# RAG Implementation Architecture Diagrams

This directory contains AWS architecture diagrams for the RAG (Retrieval-Augmented Generation) implementation based on the technical design document.

## Generated Diagrams

### 1. RAG Architecture Overview (`rag_architecture.png`)
**Purpose**: High-level system architecture showing main components and their relationships.

**Components**:
- **User**: End user interacting with the system
- **React.js Frontend**: User interface for query input and response display
- **Node.js Express API**: Backend API server handling requests
- **Amazon Kendra**: Document search and indexing service
- **Amazon Bedrock (Claude 4)**: LLM for response generation
- **Local Documents**: Source documents in ~/ea_sample_docs/rag_docs

**Key Flows**:
- User queries through React frontend
- API processes requests and coordinates with AWS services
- Kendra provides document context to Bedrock for response generation

### 2. Query Processing Flow (`rag_query_flow.png`)
**Purpose**: Detailed step-by-step flow of how user queries are processed.

**Process Steps**:
1. User submits query through React UI
2. Frontend sends POST request to /api/query
3. API Gateway routes request to Node.js backend
4. Backend queries Amazon Kendra for relevant documents
5. Kendra retrieves context from document index
6. Backend sends context to Amazon Bedrock
7. Bedrock generates AI response using Claude 4
8. Response flows back through the stack to user

**Technical Details**:
- RESTful API design with JSON responses
- Semantic search capabilities via Kendra
- Context-aware response generation

### 3. Document Ingestion Flow (`document_ingestion_flow.png`)
**Purpose**: Shows how documents are processed and indexed for search.

**Process**:
- Local documents scanned from ~/ea_sample_docs/rag_docs
- Node.js application processes and uploads documents
- Kendra data source handles content extraction
- Documents are vectorized and stored in searchable index

**Benefits**:
- Automatic content extraction and indexing
- Built-in vector embeddings via Kendra
- No need for separate embedding models

### 4. Deployment Architecture (`deployment_architecture.png`)
**Purpose**: Infrastructure and deployment view of the system.

**Components**:
- **Local Development Environment**: Linux machine running React and Node.js
- **AWS Cloud Services**: Kendra and Bedrock services
- **Infrastructure as Code**: AWS CDK stack for provisioning
- **Security**: IAM roles and policies for service access

**Deployment Strategy**:
- Local development servers (React on port 3000, Node.js on port 8000)
- AWS CDK for infrastructure provisioning
- IAM-based security model

### 5. System Overview (`system_overview.png`)
**Purpose**: Comprehensive view showing all system components and their interactions.

**Layers**:
- **Frontend Layer**: React application with sample questions component
- **Backend API Layer**: Express.js server with multiple endpoints
- **AWS Services Layer**: Kendra and Bedrock integration
- **Data Layer**: Local documents and Kendra storage
- **Infrastructure Layer**: CDK and IAM components

## Technical Architecture Highlights

### AWS Services Integration
- **Amazon Kendra Developer Edition**: Provides semantic search and document indexing
- **Amazon Bedrock with Claude 4**: Generates comprehensive, context-aware responses
- **AWS CDK**: Infrastructure as Code for consistent deployments

### API Design
- **POST /api/query**: Process natural language queries
- **GET /api/sample-questions**: Retrieve sample questions
- **POST /api/ingest**: Trigger document ingestion
- **GET /api/health**: Health check endpoint

### Security Considerations
- IAM roles with minimal required permissions
- Local environment variable management for AWS credentials
- Secure AWS service communication via SDK

### Performance Features
- Kendra's built-in semantic search optimization
- Response caching capabilities for common queries
- Efficient document processing pipeline
- Frontend loading states for better user experience

## File Locations
All diagrams are stored in:
```
/home/pandson/echo-architect-artifacts/rag-implementation-112020251100/generated-diagrams/generated-diagrams/
```

## Usage
These diagrams can be used for:
- System documentation and communication
- Architecture reviews and discussions
- Implementation planning and guidance
- Stakeholder presentations
- Technical onboarding materials

## Generated On
Thursday, November 20, 2025 at 11:04 AM EST

## Source
Based on design document: `/home/pandson/echo-architect-artifacts/rag-implementation-112020251100/specs/design.md`
