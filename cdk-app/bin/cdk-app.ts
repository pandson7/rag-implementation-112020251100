#!/usr/bin/env node
import * as cdk from 'aws-cdk-lib';
import { RagImplementationStack112020251100 } from '../lib/cdk-app-stack';

const app = new cdk.App();
new RagImplementationStack112020251100(app, 'RagImplementationStack112020251100', {
  env: { 
    account: process.env.CDK_DEFAULT_ACCOUNT, 
    region: process.env.CDK_DEFAULT_REGION 
  },
});
