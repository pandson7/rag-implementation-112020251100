# Technical Design Document

## Architecture Overview

The RAG implementation consists of three main components:
1. **Document Processing Service** - Handles document ingestion and indexing using Amazon Kendra
2. **Query Processing Service** - Manages natural language queries and response generation using Amazon Bedrock
3. **Web Interface** - React-based frontend for user interaction

## System Architecture

### High-Level Architecture
```
[React Frontend] <--> [Node.js Backend API] <--> [Amazon Kendra] 
                                           <--> [Amazon Bedrock (Claude 4)]
                     ^
                     |
              [Local Document Folder]
```

### Component Details

#### 1. Frontend (React Application)
- **Technology**: React.js with local hosting
- **Features**:
  - Query input form
  - Sample questions display and selection
  - Response display with formatting
  - Loading states and error handling
- **Hosting**: Local development server (no CloudFront)

#### 2. Backend API (Node.js)
- **Runtime**: Node.js
- **Framework**: Express.js
- **Responsibilities**:
  - Document ingestion from local folder
  - Kendra index management
  - Query processing and response generation
  - API endpoints for frontend communication

#### 3. Document Processing
- **Source**: ~/ea_sample_docs/rag_docs folder
- **Processing**: Direct upload to Amazon Kendra
- **Indexing**: Kendra handles vector embeddings and semantic search
- **Storage**: Documents stored in Kendra index with full content

#### 4. Query Processing
- **Search**: Amazon Kendra semantic search
- **Generation**: Amazon Bedrock with Claude 4 LLM
- **Context**: Full document content from Kendra results
- **Response**: Comprehensive, detailed answers

## AWS Services Integration

### Amazon Kendra
- **Purpose**: Document indexing and semantic search
- **Configuration**:
  - Developer edition index
  - Document data source for local files
  - Automatic content extraction and indexing
- **Benefits**:
  - Built-in vector embeddings
  - Semantic search capabilities
  - No need for separate embedding models

### Amazon Bedrock
- **Model**: Claude 4 (Anthropic)
- **Purpose**: Response generation using retrieved context
- **Configuration**:
  - Model access through Bedrock API
  - Context-aware prompt engineering
  - Streaming responses for better UX

## Data Flow

### Document Ingestion Flow
1. System scans ~/ea_sample_docs/rag_docs folder
2. Documents are uploaded to Kendra data source
3. Kendra processes and indexes documents
4. Full content is stored and searchable

### Query Processing Flow
1. User submits query through React frontend
2. Frontend sends request to Node.js backend
3. Backend queries Kendra for relevant documents
4. Retrieved documents provide context to Bedrock
5. Bedrock generates comprehensive response
6. Response is returned to frontend for display

## API Design

### Backend Endpoints
- `POST /api/query` - Process natural language queries
- `GET /api/sample-questions` - Retrieve sample questions
- `POST /api/ingest` - Trigger document ingestion
- `GET /api/health` - Health check endpoint

### Request/Response Format
```json
// Query Request
{
  "question": "What are the key features of the product?",
  "includeContext": true
}

// Query Response
{
  "answer": "Based on the documentation...",
  "sources": ["document1.pdf", "document2.txt"],
  "confidence": 0.95
}
```

## Infrastructure

### AWS CDK Deployment
- **Infrastructure as Code**: AWS CDK (TypeScript)
- **Resources**:
  - Kendra Index
  - IAM roles and policies
  - Bedrock model access
- **Deployment**: Simple CDK deployment (no CI/CD pipeline)

### Local Development
- **Frontend**: React development server
- **Backend**: Node.js with nodemon for development
- **Environment**: Local environment variables for AWS credentials

## Security Considerations

- IAM roles with minimal required permissions
- Local environment variable management
- No authentication required (prototype)
- Secure AWS service communication

## Performance Considerations

- Kendra query optimization
- Response caching for common queries
- Efficient document processing
- Frontend loading states for better UX

## Sample Questions Strategy

The system will include diverse sample questions:
- **Broad Concepts**: "What is the overall purpose of this system?"
- **Specific Details**: "What are the configuration requirements?"
- **Technical Patterns**: "How does the authentication flow work?"

## Testing Strategy

- Unit tests for backend API endpoints
- Integration tests for Kendra and Bedrock services
- Frontend component testing
- End-to-end testing with sample questions
- Response accuracy validation
