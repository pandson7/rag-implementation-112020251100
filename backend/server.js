const express = require('express');
const cors = require('cors');
const fs = require('fs-extra');
const path = require('path');
const { KendraClient, RetrieveCommand } = require('@aws-sdk/client-kendra');
const { BedrockRuntimeClient, InvokeModelCommand } = require('@aws-sdk/client-bedrock-runtime');
const { S3Client, PutObjectCommand } = require('@aws-sdk/client-s3');

const app = express();
const port = 3001;

// Configuration
const KENDRA_INDEX_ID = 'b29e7d33-6546-4c85-aeb1-38784cea7409';
const S3_BUCKET = 'rag-documents-112020251100';
const REGION = 'us-east-1';

// AWS clients
const kendraClient = new KendraClient({ region: REGION });
const bedrockClient = new BedrockRuntimeClient({ region: REGION });
const s3Client = new S3Client({ region: REGION });

app.use(cors());
app.use(express.json());

// Sample questions
const sampleQuestions = [
  "What are the key architectural patterns for SaaS applications?",
  "How should multi-tenancy be implemented in SaaS systems?",
  "What are the security considerations for SaaS architecture?",
  "What are the scalability patterns mentioned in the document?",
  "How should data isolation be handled in multi-tenant systems?"
];

// Document ingestion function
async function ingestDocuments() {
  try {
    const docsPath = path.join(process.env.HOME, 'ea_sample_docs', 'rag_docs');
    console.log('Scanning documents in:', docsPath);
    
    if (!await fs.pathExists(docsPath)) {
      console.log('Documents folder not found:', docsPath);
      return;
    }

    const files = await fs.readdir(docsPath);
    console.log('Found files:', files);

    for (const file of files) {
      const filePath = path.join(docsPath, file);
      const stats = await fs.stat(filePath);
      
      if (stats.isFile()) {
        console.log('Uploading file to S3:', file);
        const fileContent = await fs.readFile(filePath);
        
        await s3Client.send(new PutObjectCommand({
          Bucket: S3_BUCKET,
          Key: file,
          Body: fileContent,
          ContentType: 'application/pdf'
        }));
        
        console.log('Successfully uploaded:', file);
      }
    }

    console.log('Document ingestion completed. Files uploaded to S3.');
    console.log('Note: You may need to manually create a Kendra data source and sync it to index the documents.');

  } catch (error) {
    console.error('Error ingesting documents:', error);
  }
}

// Query processing endpoint
app.post('/api/query', async (req, res) => {
  try {
    const { question } = req.body;
    
    if (!question) {
      return res.status(400).json({ error: 'Question is required' });
    }

    console.log('Processing query:', question);

    // Retrieve relevant documents from Kendra
    const retrieveParams = {
      IndexId: KENDRA_INDEX_ID,
      QueryText: question,
      PageSize: 5
    };

    const retrieveResult = await kendraClient.send(new RetrieveCommand(retrieveParams));
    console.log('Kendra retrieve results:', retrieveResult.ResultItems?.length || 0);

    // Build context from retrieved documents
    let context = '';
    const sources = [];
    
    if (retrieveResult.ResultItems && retrieveResult.ResultItems.length > 0) {
      retrieveResult.ResultItems.forEach((item, index) => {
        if (item.Content) {
          context += `Document ${index + 1}: ${item.Content}\n\n`;
          if (item.DocumentTitle) {
            sources.push(item.DocumentTitle);
          }
        }
      });
    }

    if (!context) {
      return res.json({
        answer: "I couldn't find relevant information in the documents to answer your question. This might be because the documents haven't been indexed yet in Kendra, or the question doesn't match the available content. Please ensure the Kendra data source has been created and synced.",
        sources: [],
        confidence: 0
      });
    }

    // Generate response using Bedrock
    const prompt = `Based on the following context from the documents, please provide a comprehensive and detailed answer to the question.

Context:
${context}

Question: ${question}

Please provide a thorough answer based on the context provided. If the context doesn't contain enough information to fully answer the question, please indicate what information is available and what might be missing.`;

    const bedrockParams = {
      modelId: 'global.anthropic.claude-sonnet-4-20250514-v1:0',
      contentType: 'application/json',
      accept: 'application/json',
      body: JSON.stringify({
        anthropic_version: 'bedrock-2023-05-31',
        max_tokens: 2000,
        messages: [
          {
            role: 'user',
            content: prompt
          }
        ]
      })
    };

    const bedrockResult = await bedrockClient.send(new InvokeModelCommand(bedrockParams));
    const responseBody = JSON.parse(new TextDecoder().decode(bedrockResult.body));
    
    const answer = responseBody.content[0].text;

    res.json({
      answer,
      sources: [...new Set(sources)],
      confidence: 0.9
    });

  } catch (error) {
    console.error('Error processing query:', error);
    res.status(500).json({ error: 'Failed to process query: ' + error.message });
  }
});

// Sample questions endpoint
app.get('/api/sample-questions', (req, res) => {
  res.json({ questions: sampleQuestions });
});

// Document ingestion endpoint
app.post('/api/ingest', async (req, res) => {
  try {
    await ingestDocuments();
    res.json({ message: 'Document ingestion completed. Files uploaded to S3. Please create and sync a Kendra data source to index the documents.' });
  } catch (error) {
    console.error('Error in ingestion endpoint:', error);
    res.status(500).json({ error: 'Failed to ingest documents' });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'healthy', timestamp: new Date().toISOString() });
});

// Start server and ingest documents
app.listen(port, async () => {
  console.log(`RAG backend server running on port ${port}`);
  console.log('Starting document ingestion...');
  await ingestDocuments();
  console.log('Document ingestion completed');
});
