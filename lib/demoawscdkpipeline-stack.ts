import * as cdk from 'aws-cdk-lib/core';
import { Construct } from 'constructs';
// import * as sqs from 'aws-cdk-lib/aws-sqs'; 
import { CodePipeline, CodePipelineSource, ShellStep } from 'aws-cdk-lib/pipelines';

export class DemoawscdkpipelineStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    // The code that defines your stack goes here

    //AWS CDK Pipeline
    const pipeline = new CodePipeline(this, 'Pipeline', {
      pipelineName: 'MyServicePipeline',
      synth: new ShellStep('Synth', {
        input: CodePipelineSource.gitHub('iamprasadpasupuleti/awscdkpipelinerepo', 'main', {
          authentication: cdk.SecretValue.secretsManager('github-token')}),
        commands: [
          'npm install -g aws-cdk', // install AWS CDK
          'npm ci', // install dependencies
          'npm run build', // build the project
          'npx cdk synth' // synthesize the CloudFormation template
        ]
      })
    });
  }
}
