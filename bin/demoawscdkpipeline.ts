#!/usr/bin/env node
import * as cdk from 'aws-cdk-lib/core';
import { DemoawscdkpipelineStack } from '../lib/demoawscdkpipeline-stack';

const app = new cdk.App();
new DemoawscdkpipelineStack(app, 'DemoawscdkpipelineStack', {
 
  env: { account: '390888050390', region: 'us-west-2' }
});
