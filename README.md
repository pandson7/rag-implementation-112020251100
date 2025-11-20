# RAG Implementation Project

A comprehensive Retrieval-Augmented Generation (RAG) system built on AWS infrastructure using CDK, featuring document ingestion, vector search, and intelligent query processing.

## Project Overview

This project implements a production-ready RAG system that combines the power of large language models with domain-specific knowledge retrieval. The system enables users to upload documents, process them into searchable vectors, and query them using natural language.

## Architecture

The system is built using AWS services and follows a serverless architecture pattern:

- **Frontend**: React-based web interface for document upload and querying
- **Backend**: Express.js API server with AWS SDK integration
- **Infrastructure**: AWS CDK for Infrastructure as Code
- **Storage**: Amazon S3 for document storage, OpenSearch for vector search
- **Processing**: AWS Lambda for document processing and embedding generation
- **AI/ML**: Amazon Bedrock for LLM integration

## Features

- Document upload and processing (PDF, TXT, DOCX)
- Automatic text extraction and chunking
- Vector embedding generation using Amazon Bedrock
- Semantic search capabilities
- Natural language query interface
- Real-time response generation
- Scalable serverless architecture

## Project Structure

```
rag-implementation-112020251100/
├── backend/                    # Express.js API server
├── frontend/                   # React web application
├── cdk-app/                   # AWS CDK infrastructure code
├── src/                       # Lambda function source code
├── tests/                     # Test files
├── specs/                     # Project specifications
├── generated-diagrams/        # Architecture diagrams
├── pricing/                   # Cost analysis reports
├── jira-stories-summary.md    # Project management artifacts
└── README.md                  # This file
```

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- AWS CLI configured with appropriate permissions
- AWS CDK CLI installed (`npm install -g aws-cdk`)
- Docker (for local development)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd rag-implementation-112020251100
   ```

2. **Install dependencies**
   ```bash
   # Install CDK dependencies
   cd cdk-app
   npm install
   
   # Install backend dependencies
   cd ../backend
   npm install
   
   # Install frontend dependencies
   cd ../frontend
   npm install
   ```

3. **Deploy infrastructure**
   ```bash
   cd cdk-app
   npm run build
   cdk bootstrap  # First time only
   cdk deploy
   ```

4. **Start local development**
   ```bash
   # Start backend server
   cd backend
   npm start
   
   # Start frontend (in another terminal)
   cd frontend
   npm start
   ```

## Infrastructure

The AWS infrastructure includes:

- **S3 Buckets**: Document storage and processed content
- **OpenSearch Domain**: Vector database for semantic search
- **Lambda Functions**: Document processing and query handling
- **API Gateway**: RESTful API endpoints
- **IAM Roles**: Secure service-to-service communication
- **CloudWatch**: Monitoring and logging

## Usage

1. **Upload Documents**: Use the web interface to upload PDF, TXT, or DOCX files
2. **Processing**: Documents are automatically processed and indexed
3. **Query**: Ask questions in natural language about your documents
4. **Results**: Receive contextually relevant answers with source citations

## API Endpoints

- `POST /upload` - Upload documents for processing
- `POST /query` - Submit natural language queries
- `GET /documents` - List uploaded documents
- `DELETE /documents/:id` - Remove documents

## Configuration

Key configuration files:
- `cdk-app/cdk.json` - CDK configuration
- `backend/package.json` - Backend dependencies
- `frontend/package.json` - Frontend dependencies

## Monitoring and Logging

- CloudWatch Logs for application logging
- CloudWatch Metrics for performance monitoring
- X-Ray tracing for distributed request tracking

## Cost Analysis

Detailed cost analysis is available in the `pricing/` directory:
- Monthly estimated costs: $150-300 (varies by usage)
- Pay-per-use model for most services
- Cost optimization recommendations included

## Security

- IAM roles with least privilege access
- VPC isolation for OpenSearch
- Encryption at rest and in transit
- API authentication and authorization

## Testing

```bash
# Run CDK tests
cd cdk-app
npm test

# Run backend tests
cd backend
npm test
```

## Deployment

The project uses AWS CDK for infrastructure deployment:

```bash
cd cdk-app
cdk diff    # Preview changes
cdk deploy  # Deploy to AWS
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## Documentation

- [Requirements](specs/requirements.md) - Detailed project requirements
- [Design](specs/design.md) - System design and architecture
- [Tasks](specs/tasks.md) - Development tasks and milestones
- [Architecture Diagrams](generated-diagrams/) - Visual system overview

## Support

For questions or issues:
1. Check the documentation in the `specs/` directory
2. Review the architecture diagrams
3. Check CloudWatch logs for runtime issues
4. Create an issue in the repository

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- AWS CDK team for the infrastructure framework
- Amazon Bedrock for AI/ML capabilities
- OpenSearch community for vector search functionality
