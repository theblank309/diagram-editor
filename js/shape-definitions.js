/**
 * shape-definitions.js - The 8 Diagram Type Catalogs & Shape Component Registry
 * Contains:
 * 1. Architecture
 * 2. Flowchart
 * 3. Sequence
 * 4. ER / data model
 * 5. Timeline
 * 6. High-Level
 * 7. Process
 * 8. Database schema
 */
import { nid, K, ST } from './config.js';
import { makeIconPreview } from './cloud-icons.js';

// Common base factories
const createBox = (x, y, w, h, text, shape = 'rect', options = {}) => ({
  t: 'box',
  id: nid(),
  shape,
  x, y, w, h,
  text,
  fill: K.white,
  stroke: K.ink,
  sw: 1.2,
  fs: 12,
  tc: K.ink,
  dash: '',
  ...options
});

const createTable = (x, y, w, text, options = {}) => ({
  t: 'table',
  id: nid(),
  x, y, w,
  text,
  fill: 'rgba(26, 26, 26, 0.03)',
  stroke: K.ink,
  sw: 1.2,
  fs: 12,
  tc: K.ink,
  dash: '',
  ...options
});

const createLifeline = (x, y, text, h = 320, options = {}) => ({
  t: 'life',
  id: nid(),
  x, y,
  w: 120,
  h,
  text,
  fill: K.white,
  stroke: K.ink,
  sw: 1.2,
  fs: 12,
  tc: K.ink,
  dash: '',
  ...options
});


const makeIconComp = (id, name, group, provider, label, shape, w = 165, h = 64, extraOpts = {}) => ({
  id,
  name,
  group,
  provider,
  preview: makeIconPreview(shape),
  create: (x, y) => createBox(x, y, w, h, label, shape, {
    stroke: '#1a1a1a',
    fill: '#ffffff',
    tc: '#1a1a1a',
    sw: 1.2,
    ...extraOpts
  })
});
const createZone = (x, y, w, h, text, options = {}) => ({
  t: 'box',
  id: nid(),
  shape: 'zone',
  x, y, w, h,
  text,
  fill: 'rgba(26, 26, 26, 0.02)',
  stroke: 'rgba(26, 26, 26, 0.12)',
  sw: 1,
  fs: 11,
  tc: 'rgba(26, 26, 26, 0.55)',
  dash: 'dashed',
  ...options
});

export const COMMON_TOOLS = [
  {
    id: 'tool-select',
    tool: 'sel',
    name: 'Select',
    shortcut: 'V',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 3l7 18 3-7 7-3L3 3z"/></svg>`
  },
  {
    id: 'tool-line',
    tool: 'line',
    name: 'Connector',
    shortcut: 'L',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 19L19 5M19 5v6M19 5h-6"/></svg>`
  },
  {
    id: 'tool-text',
    tool: 'text',
    name: 'Text Note',
    shortcut: 'T',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7V4h16v3M12 4v16M8 20h8"/></svg>`
  },
  {
    id: 'tool-zone',
    tool: 'zone',
    name: 'Boundary',
    shortcut: 'Z',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="3 3"><rect x="3" y="3" width="18" height="18" rx="4"/></svg>`
  }
];

export const DIAGRAM_TYPES = {
  // 1. Architecture
  architecture: {
    id: 'architecture',
    name: 'Architecture',
    description: 'Cloud infrastructure, microservices, and system architecture diagrams',
    templateKey: 'Architecture',
    components: [
      // ==========================================
      // BASIC SHAPES & COMPONENTS (provider: 'basic')
      // Appears in both AWS and Azure modes
      // ==========================================
      {
        id: 'basic-rect',
        name: 'Rectangle Box',
        group: 'Basic Shapes & Components',
        provider: 'basic',
        preview: '<rect x="8" y="9" width="44" height="20" rx="3" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/>',
        create: (x, y) => createBox(x, y, 160, 60, 'Process Step', 'rect', { fs: 13, bold: false })
      },
      {
        id: 'basic-round',
        name: 'Rounded Node',
        group: 'Basic Shapes & Components',
        provider: 'basic',
        preview: '<rect x="8" y="9" width="44" height="20" rx="10" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/>',
        create: (x, y) => createBox(x, y, 160, 56, 'Application Node', 'round', { fs: 13, bold: false })
      },
      {
        id: 'basic-cylinder',
        name: 'Database Store',
        group: 'Basic Shapes & Components',
        provider: 'basic',
        preview: '<path d="M14 11a16 4 0 0 1 32 0v16a16 4 0 0 1 -32 0z" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><path d="M14 11a16 4 0 0 0 32 0" fill="none" stroke="#1a1a1a"/>',
        create: (x, y) => createBox(x, y, 140, 70, 'Database Store', 'cyl', { fs: 13, bold: false })
      },
      {
        id: 'basic-diamond',
        name: 'Decision / Router',
        group: 'Basic Shapes & Components',
        provider: 'basic',
        preview: '<polygon points="30,8 52,19 30,30 8,19" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/>',
        create: (x, y) => createBox(x, y, 160, 80, 'Decision Router', 'diamond', { fs: 12, bold: false })
      },
      {
        id: 'basic-parallelogram',
        name: 'Input / Output',
        group: 'Basic Shapes & Components',
        provider: 'basic',
        preview: '<polygon points="14,9 52,9 46,29 8,29" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/>',
        create: (x, y) => createBox(x, y, 160, 60, 'Data Payload', 'parallelogram', { fs: 13, bold: false })
      },
      {
        id: 'basic-document',
        name: 'Document / Report',
        group: 'Basic Shapes & Components',
        provider: 'basic',
        preview: '<path d="M10 9h40v14c-10-4-20 4-40 0z" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/>',
        create: (x, y) => createBox(x, y, 150, 70, 'Document Report', 'document', { fs: 13, bold: false })
      },
      {
        id: 'basic-zone',
        name: 'Boundary Zone',
        group: 'Basic Shapes & Components',
        provider: 'basic',
        preview: '<rect x="6" y="6" width="48" height="26" rx="4" fill="rgba(26,26,26,0.02)" stroke="#1a1a1a" stroke-width="1" stroke-dasharray="4 2"/><text x="10" y="14" font-size="7" font-weight="600" fill="#1a1a1a">Zone</text>',
        create: (x, y) => createZone(x, y, 460, 280, 'System Boundary / Subnet')
      },
      {
        id: 'basic-note',
        name: 'Note / Remark',
        group: 'Basic Shapes & Components',
        provider: 'basic',
        preview: '<rect x="10" y="7" width="40" height="24" rx="2" fill="#fffbeb" stroke="#d97706" stroke-width="1"/><line x1="16" y1="14" x2="44" y2="14" stroke="#d97706" stroke-width="1"/><line x1="16" y1="20" x2="36" y2="20" stroke="#d97706" stroke-width="1"/>',
        create: (x, y) => createBox(x, y, 150, 70, 'Note: Details here', 'rect', {
          fill: '#fffbeb',
          stroke: '#d97706',
          tc: '#92400e',
          sw: 1.2,
          fs: 12
        })
      },
      {
        id: 'basic-client',
        name: 'Desktop Client / Browser',
        group: 'Basic Shapes & Components',
        provider: 'basic',
        preview: '<rect x="10" y="8" width="40" height="19" rx="3" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><path d="M23 31 h14 M30 27 v4" stroke="#1a1a1a" stroke-width="1.2"/>',
        create: (x, y) => createBox(x, y, 150, 68, 'User Client\nDesktop Browser', 'client', { fs: 12, bold: false })
      },
      {
        id: 'basic-mobile',
        name: 'Mobile Client / Phone',
        group: 'Basic Shapes & Components',
        provider: 'basic',
        preview: '<rect x="19" y="6" width="22" height="30" rx="4" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><line x1="26" y1="9" x2="34" y2="9" stroke="#1a1a1a" stroke-width="1.2"/><line x1="27" y1="33" x2="33" y2="33" stroke="#1a1a1a" stroke-width="1.2"/>',
        create: (x, y) => createBox(x, y, 140, 72, 'Mobile Client\niOS / Android App', 'mobile', { fs: 12, bold: false })
      },
      {
        id: 'basic-server',
        name: 'Server Host / Node',
        group: 'Basic Shapes & Components',
        provider: 'basic',
        preview: '<rect x="8" y="9" width="44" height="22" rx="2" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><line x1="12" y1="15" x2="40" y2="15" stroke="#1a1a1a" stroke-width="1"/><circle cx="45" cy="15" r="1.5" fill="#1a1a1a"/><line x1="12" y1="24" x2="40" y2="24" stroke="#1a1a1a" stroke-width="1"/><circle cx="45" cy="24" r="1.5" fill="#1a1a1a"/>',
        create: (x, y) => createBox(x, y, 160, 64, 'Compute Node\nServer Host', 'server', { fs: 12, bold: false })
      },
      {
        id: 'basic-cloud',
        name: 'Cloud / External API',
        group: 'Basic Shapes & Components',
        provider: 'basic',
        preview: '<path d="M16 26 h28 a8 8 0 0 0 4-15 a10 10 0 0 0 -17-4 a9 9 0 0 0 -15 9 a7 7 0 0 0 0 10 z" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/>',
        create: (x, y) => createBox(x, y, 160, 68, 'External Cloud\nThird-Party API', 'cloud', { fs: 12, bold: false })
      },
      {
        id: 'basic-storage',
        name: 'Storage Canister',
        group: 'Basic Shapes & Components',
        provider: 'basic',
        preview: '<rect x="12" y="8" width="36" height="6" rx="2" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><path d="M14 14 h32 v14 a4 4 0 0 1 -4 4 h-24 a4 4 0 0 1 -4 -4 z" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/>',
        create: (x, y) => createBox(x, y, 150, 68, 'Object Store\nAsset Bucket', 'storage', { fs: 12, bold: false })
      },
      {
        id: 'basic-queue',
        name: 'Message Queue / Buffer',
        group: 'Basic Shapes & Components',
        provider: 'basic',
        preview: '<rect x="8" y="11" width="44" height="18" rx="9" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><line x1="22" y1="11" x2="22" y2="29" stroke="#1a1a1a"/><line x1="30" y1="11" x2="30" y2="29" stroke="#1a1a1a"/><line x1="38" y1="11" x2="38" y2="29" stroke="#1a1a1a"/>',
        create: (x, y) => createBox(x, y, 160, 60, 'Message Buffer\nFIFO Queue', 'queue', { fs: 12, bold: false })
      },

      // ==========================================
      // AWS SERVICES (provider: 'aws')
      // ==========================================
      // AWS Compute
      makeIconComp('aws-ec2', 'EC2', 'AWS Compute', 'aws', 'Amazon EC2\nElastic Compute Cloud', 'aws-ec2'),
      makeIconComp('aws-lambda', 'Lambda', 'AWS Compute', 'aws', 'AWS Lambda\nServerless Function', 'aws-lambda'),
      makeIconComp('aws-ecs', 'ECS', 'AWS Compute', 'aws', 'Amazon ECS\nElastic Container Service', 'aws-ecs'),
      makeIconComp('aws-eks', 'EKS', 'AWS Compute', 'aws', 'Amazon EKS\nManaged Kubernetes', 'aws-eks'),
      makeIconComp('aws-fargate', 'Fargate', 'AWS Compute', 'aws', 'AWS Fargate\nServerless Containers', 'aws-fargate'),
      makeIconComp('aws-apprunner', 'App Runner', 'AWS Compute', 'aws', 'AWS App Runner\nContainer Web Apps', 'aws-apprunner'),
      makeIconComp('aws-beanstalk', 'Elastic Beanstalk', 'AWS Compute', 'aws', 'Elastic Beanstalk\nPaaS Web Apps', 'aws-beanstalk'),

      // AWS Storage (rendered as simple storage canister/volume shape with icon)
      makeIconComp('aws-s3', 'S3', 'AWS Storage', 'aws', 'Amazon S3\nObject Storage Bucket', 'aws-s3', 160, 68, { resourceShape: 'storage' }),
      makeIconComp('aws-ebs', 'EBS', 'AWS Storage', 'aws', 'Amazon EBS\nBlock Storage Volume', 'aws-ebs', 160, 68, { resourceShape: 'storage' }),
      makeIconComp('aws-efs', 'EFS', 'AWS Storage', 'aws', 'Amazon EFS\nElastic File System', 'aws-efs', 160, 68, { resourceShape: 'storage' }),
      makeIconComp('aws-glacier', 'S3 Glacier', 'AWS Storage', 'aws', 'S3 Glacier\nArchive Cold Storage', 'aws-glacier', 160, 68, { resourceShape: 'storage' }),
      makeIconComp('aws-fsx', 'FSx', 'AWS Storage', 'aws', 'Amazon FSx\nManaged File Storage', 'aws-fsx', 160, 68, { resourceShape: 'storage' }),

      // AWS Database (rendered as cylinder shape with icon)
      makeIconComp('aws-rds', 'RDS', 'AWS Database', 'aws', 'Amazon RDS\nRelational Database', 'aws-rds', 160, 68, { resourceShape: 'cyl' }),
      makeIconComp('aws-aurora', 'Aurora', 'AWS Database', 'aws', 'Amazon Aurora\nServerless SQL Cluster', 'aws-aurora', 160, 68, { resourceShape: 'cyl' }),
      makeIconComp('aws-dynamodb', 'DynamoDB', 'AWS Database', 'aws', 'Amazon DynamoDB\nNoSQL Key-Value Store', 'aws-dynamodb', 160, 68, { resourceShape: 'cyl' }),
      makeIconComp('aws-elasticache', 'ElastiCache', 'AWS Database', 'aws', 'Amazon ElastiCache\nRedis / Memcached', 'aws-elasticache', 160, 68, { resourceShape: 'cyl' }),
      makeIconComp('aws-documentdb', 'DocumentDB', 'AWS Database', 'aws', 'Amazon DocumentDB\nMongoDB Compatible', 'aws-documentdb', 160, 68, { resourceShape: 'cyl' }),
      makeIconComp('aws-redshift-db', 'Redshift', 'AWS Database', 'aws', 'Amazon Redshift\nCloud Data Warehouse', 'aws-redshift', 160, 68, { resourceShape: 'cyl' }),

      // AWS Networking
      makeIconComp('aws-vpc-box', 'Amazon VPC', 'AWS Networking', 'aws', 'Amazon VPC\nIsolated Cloud Network', 'aws-vpc'),
      makeIconComp('aws-subnet-box', 'VPC Subnet', 'AWS Networking', 'aws', 'VPC Subnet\nCIDR IP Network Range', 'aws-subnet'),
      makeIconComp('aws-igw', 'Internet Gateway', 'AWS Networking', 'aws', 'Internet Gateway\nVPC Public Ingress/Egress', 'aws-igw'),
      makeIconComp('aws-nat', 'NAT Gateway', 'AWS Networking', 'aws', 'NAT Gateway\nOutbound IPv4 Subnet Egress', 'aws-nat'),
      makeIconComp('aws-transit-gw', 'Transit Gateway', 'AWS Networking', 'aws', 'Transit Gateway\nCentral Network Hub', 'aws-transit-gw'),
      makeIconComp('aws-route53', 'Route 53', 'AWS Networking', 'aws', 'Route 53\nGlobal DNS & Traffic', 'aws-route53'),
      makeIconComp('aws-cloudfront', 'CloudFront', 'AWS Networking', 'aws', 'Amazon CloudFront\nGlobal Edge CDN', 'aws-cloudfront'),
      makeIconComp('aws-alb', 'Load Balancer (ALB)', 'AWS Networking', 'aws', 'AWS ALB / NLB\nElastic Load Balancing', 'aws-alb'),
      makeIconComp('aws-directconnect', 'Direct Connect', 'AWS Networking', 'aws', 'Direct Connect\nDedicated Private Link', 'aws-direct-connect'),
      makeIconComp('aws-vpngw', 'VPN Gateway', 'AWS Networking', 'aws', 'AWS Site-to-Site VPN\nEncrypted IPSec Tunnel', 'aws-vpn'),
      makeIconComp('aws-privatelink', 'PrivateLink', 'AWS Networking', 'aws', 'AWS PrivateLink\nVPC Endpoint Interface', 'aws-privatelink'),
      makeIconComp('aws-firewall', 'Network Firewall', 'AWS Networking', 'aws', 'AWS Network Firewall\nVPC State Guard', 'aws-firewall'),

      // AWS Security
      makeIconComp('aws-iam', 'IAM', 'AWS Security', 'aws', 'AWS IAM\nIdentity & Access Mgmt', 'aws-iam'),
      makeIconComp('aws-cognito', 'Cognito', 'AWS Security', 'aws', 'Amazon Cognito\nUser Pool & OAuth2 Auth', 'aws-cognito'),
      makeIconComp('aws-kms', 'KMS', 'AWS Security', 'aws', 'AWS KMS\nKey Management Service', 'aws-kms'),
      makeIconComp('aws-secrets', 'Secrets Manager', 'AWS Security', 'aws', 'Secrets Manager\nRotated Credentials', 'aws-secrets'),
      makeIconComp('aws-acm', 'Certificate Manager', 'AWS Security', 'aws', 'AWS ACM\nSSL/TLS Certificates', 'aws-acm'),
      makeIconComp('aws-waf', 'AWS WAF', 'AWS Security', 'aws', 'AWS WAF\nWeb App Firewall', 'aws-waf'),
      makeIconComp('aws-shield', 'Shield', 'AWS Security', 'aws', 'AWS Shield\nDDoS Protection', 'aws-shield'),
      makeIconComp('aws-guardduty', 'GuardDuty', 'AWS Security', 'aws', 'Amazon GuardDuty\nIntelligent Threat Detect', 'aws-guardduty'),
      makeIconComp('aws-securityhub', 'Security Hub', 'AWS Security', 'aws', 'AWS Security Hub\nCSPM Security Posture', 'aws-security-hub'),

      // AWS Integration
      makeIconComp('aws-apigateway', 'API Gateway', 'AWS Integration', 'aws', 'Amazon API Gateway\nREST / WebSocket API', 'aws-apigateway'),
      makeIconComp('aws-sqs', 'SQS', 'AWS Integration', 'aws', 'Amazon SQS\nStandard / FIFO Queue', 'aws-sqs'),
      makeIconComp('aws-sns', 'SNS', 'AWS Integration', 'aws', 'Amazon SNS\nPub/Sub Topic Fan-out', 'aws-sns'),
      makeIconComp('aws-eventbridge', 'EventBridge', 'AWS Integration', 'aws', 'Amazon EventBridge\nServerless Event Bus', 'aws-eventbridge'),
      makeIconComp('aws-stepfunctions', 'Step Functions', 'AWS Integration', 'aws', 'AWS Step Functions\nServerless State Machine', 'aws-stepfunctions'),
      makeIconComp('aws-amazonmq', 'Amazon MQ', 'AWS Integration', 'aws', 'Amazon MQ\nActiveMQ / RabbitMQ', 'aws-amazonmq'),
      makeIconComp('aws-kinesis', 'Kinesis', 'AWS Integration', 'aws', 'Amazon Kinesis\nReal-time Data Streaming', 'aws-kinesis'),

      // AWS Monitoring
      makeIconComp('aws-cloudwatch', 'CloudWatch', 'AWS Monitoring', 'aws', 'Amazon CloudWatch\nMetrics, Logs & Alarms', 'aws-cloudwatch'),
      makeIconComp('aws-cloudtrail', 'CloudTrail', 'AWS Monitoring', 'aws', 'AWS CloudTrail\nAPI Audit & Activity Logs', 'aws-cloudtrail'),
      makeIconComp('aws-config', 'AWS Config', 'AWS Monitoring', 'aws', 'AWS Config\nResource Governance', 'aws-config'),
      makeIconComp('aws-xray', 'X-Ray', 'AWS Monitoring', 'aws', 'AWS X-Ray\nDistributed Tracing', 'aws-xray'),
      makeIconComp('aws-ssm', 'Systems Manager', 'AWS Monitoring', 'aws', 'Systems Manager (SSM)\nNode & Ops Management', 'aws-ssm'),

      // AWS DevOps
      makeIconComp('aws-ecr', 'ECR', 'AWS DevOps', 'aws', 'Amazon ECR\nContainer Registry', 'aws-ecr'),
      makeIconComp('aws-codebuild', 'CodeBuild', 'AWS DevOps', 'aws', 'AWS CodeBuild\nBuild & Test Automation', 'aws-codebuild'),
      makeIconComp('aws-codepipeline', 'CodePipeline', 'AWS DevOps', 'aws', 'AWS CodePipeline\nContinuous Delivery CI/CD', 'aws-codepipeline'),
      makeIconComp('aws-codedeploy', 'CodeDeploy', 'AWS DevOps', 'aws', 'AWS CodeDeploy\nAutomated Deployment', 'aws-codedeploy'),
      makeIconComp('aws-cloudformation', 'CloudFormation', 'AWS DevOps', 'aws', 'AWS CloudFormation\nInfrastructure as Code', 'aws-cloudformation'),

      // AWS AI/ML
      makeIconComp('aws-bedrock', 'Amazon Bedrock', 'AWS AI/ML', 'aws', 'Amazon Bedrock\nGenerative AI Models', 'aws-bedrock'),
      makeIconComp('aws-bedrock-agents', 'Bedrock Agents', 'AWS AI/ML', 'aws', 'Bedrock Agents\nAutonomous Multi-step AI', 'aws-bedrock-agents'),
      makeIconComp('aws-knowledge-bases', 'Knowledge Bases', 'AWS AI/ML', 'aws', 'Knowledge Bases\nRAG Vector Retrieval', 'aws-knowledge-bases'),
      makeIconComp('aws-sagemaker', 'SageMaker AI', 'AWS AI/ML', 'aws', 'Amazon SageMaker\nMachine Learning Platform', 'aws-sagemaker'),
      makeIconComp('aws-opensearch', 'OpenSearch', 'AWS AI/ML', 'aws', 'Amazon OpenSearch\nSearch & Vector Database', 'aws-opensearch'),

      // AWS Analytics
      makeIconComp('aws-glue', 'AWS Glue', 'AWS Analytics', 'aws', 'AWS Glue\nServerless ETL & Catalog', 'aws-glue'),
      makeIconComp('aws-athena', 'Athena', 'AWS Analytics', 'aws', 'Amazon Athena\nServerless SQL on S3', 'aws-athena'),
      makeIconComp('aws-emr', 'Amazon EMR', 'AWS Analytics', 'aws', 'Amazon EMR\nBig Data Spark & Hadoop', 'aws-emr'),
      makeIconComp('aws-quicksight', 'QuickSight', 'AWS Analytics', 'aws', 'Amazon QuickSight\nCloud BI & Dashboards', 'aws-quicksight'),
      makeIconComp('aws-lakeformation', 'Lake Formation', 'AWS Analytics', 'aws', 'AWS Lake Formation\nData Lake Governance', 'aws-lakeformation'),

      // AWS Hybrid / Migration
      makeIconComp('aws-outposts', 'Outposts', 'AWS Hybrid / Migration', 'aws', 'AWS Outposts\nOn-Premises Infrastructure', 'aws-outposts'),
      makeIconComp('aws-datasync', 'DataSync', 'AWS Hybrid / Migration', 'aws', 'AWS DataSync\nAutomated Data Transfer', 'aws-datasync'),
      makeIconComp('aws-dms', 'Database Migration (DMS)', 'AWS Hybrid / Migration', 'aws', 'AWS DMS\nDatabase Migration Service', 'aws-dms'),
      makeIconComp('aws-mgn', 'Application Migration (MGN)', 'AWS Hybrid / Migration', 'aws', 'AWS MGN\nLift-and-Shift Migration', 'aws-mgn'),

      // AWS IoT
      makeIconComp('aws-iotcore', 'IoT Core', 'AWS IoT', 'aws', 'AWS IoT Core\nDevice Connectivity Hub', 'aws-iot-core'),
      makeIconComp('aws-greengrass', 'IoT Greengrass', 'AWS IoT', 'aws', 'AWS IoT Greengrass\nEdge Compute & ML', 'aws-greengrass'),

      // ==========================================
      // AZURE SERVICES (provider: 'azure')
      // ==========================================
      // Azure Compute
      makeIconComp('azure-vm', 'Virtual Machines', 'Azure Compute', 'azure', 'Azure Virtual Machines\nLinux / Windows VMs', 'azure-vm'),
      makeIconComp('azure-vmss', 'VM Scale Sets (VMSS)', 'Azure Compute', 'azure', 'Azure VMSS\nAuto-scaling VM Sets', 'azure-vmss'),
      makeIconComp('azure-functions', 'Azure Functions', 'Azure Compute', 'azure', 'Azure Functions\nServerless Compute', 'azure-functions'),
      makeIconComp('azure-appservice', 'App Service', 'Azure Compute', 'azure', 'Azure App Service\nManaged Web Apps & APIs', 'azure-appservice'),
      makeIconComp('azure-aks', 'AKS', 'Azure Compute', 'azure', 'Azure Kubernetes (AKS)\nManaged K8s Cluster', 'azure-aks'),
      makeIconComp('azure-container-apps', 'Container Apps', 'Azure Compute', 'azure', 'Azure Container Apps\nServerless Microservices', 'azure-container-apps'),
      makeIconComp('azure-aci', 'Container Instances (ACI)', 'Azure Compute', 'azure', 'Azure ACI\nFast Serverless Containers', 'azure-aci'),

      // Azure Storage
      makeIconComp('azure-blob', 'Blob Storage', 'Azure Storage', 'azure', 'Azure Blob Storage\nObject Storage for Data', 'azure-blob'),
      makeIconComp('azure-files', 'Azure Files', 'Azure Storage', 'azure', 'Azure Files\nManaged SMB / NFS Shares', 'azure-files'),
      makeIconComp('azure-queue', 'Queue Storage', 'Azure Storage', 'azure', 'Azure Queue Storage\nSimple Message Queue', 'azure-queue'),
      makeIconComp('azure-table-storage', 'Table Storage', 'Azure Storage', 'azure', 'Azure Table Storage\nNoSQL Key-Value Store', 'azure-table-storage'),
      makeIconComp('azure-disks', 'Managed Disks', 'Azure Storage', 'azure', 'Azure Managed Disks\nBlock Storage for VMs', 'azure-disks'),
      makeIconComp('azure-datalake', 'Data Lake Storage', 'Azure Storage', 'azure', 'Azure Data Lake (ADLS Gen2)\nBig Data Analytics Store', 'azure-datalake'),

      // Azure Database
      makeIconComp('azure-sql', 'Azure SQL Database', 'Azure Database', 'azure', 'Azure SQL Database\nManaged Relational SQL', 'azure-sql'),
      makeIconComp('azure-sql-mi', 'SQL Managed Instance', 'Azure Database', 'azure', 'SQL Managed Instance\nFully Managed SQL Server', 'azure-sql-mi'),
      makeIconComp('azure-postgres', 'Azure PostgreSQL', 'Azure Database', 'azure', 'Azure PostgreSQL\nFlexible Server Database', 'azure-postgres'),
      makeIconComp('azure-cosmos', 'Cosmos DB', 'Azure Database', 'azure', 'Azure Cosmos DB\nGlobally Distributed NoSQL', 'azure-cosmos'),
      makeIconComp('azure-redis', 'Azure Managed Redis', 'Azure Database', 'azure', 'Azure Managed Redis\nHigh-Performance In-Memory', 'azure-redis'),

      // Azure Networking
      makeIconComp('azure-vnet-box', 'Virtual Network (VNet)', 'Azure Networking', 'azure', 'Azure Virtual Network\nIsolated Cloud Network', 'azure-vnet'),
      makeIconComp('azure-subnet-box', 'Subnet', 'Azure Networking', 'azure', 'Azure VNet Subnet\nNetwork Partition', 'aws-subnet'),
      makeIconComp('azure-peering', 'VNet Peering', 'Azure Networking', 'azure', 'VNet Peering\nCross-VNet Private Connect', 'azure-peering'),
      makeIconComp('azure-vpngw', 'VPN Gateway', 'Azure Networking', 'azure', 'Azure VPN Gateway\nCross-Premises IPSec Tunnel', 'azure-vpngw'),
      makeIconComp('azure-expressroute', 'ExpressRoute', 'Azure Networking', 'azure', 'Azure ExpressRoute\nPrivate Dedicated Link', 'azure-expressroute'),
      makeIconComp('azure-nat', 'NAT Gateway', 'Azure Networking', 'azure', 'Azure Virtual NAT\nOutbound Internet Gateway', 'azure-nat'),
      makeIconComp('azure-dns', 'Azure DNS', 'Azure Networking', 'azure', 'Azure DNS\nDomain Name Hosting', 'azure-dns'),
      makeIconComp('azure-loadbalancer', 'Load Balancer', 'Azure Networking', 'azure', 'Azure Load Balancer\nUltra-Low Latency L4 LB', 'azure-loadbalancer'),
      makeIconComp('azure-appgw', 'Application Gateway', 'Azure Networking', 'azure', 'Application Gateway\nL7 Ingress & WAF Offload', 'azure-app-gw'),
      makeIconComp('azure-frontdoor', 'Azure Front Door', 'Azure Networking', 'azure', 'Azure Front Door\nGlobal Web CDN & Routing', 'azure-frontdoor'),
      makeIconComp('azure-trafficmanager', 'Traffic Manager', 'Azure Networking', 'azure', 'Azure Traffic Manager\nDNS-Based Global Balancing', 'azure-trafficmanager'),
      makeIconComp('azure-firewall', 'Azure Firewall', 'Azure Networking', 'azure', 'Azure Firewall\nCloud-Native Network Guard', 'azure-firewall'),
      makeIconComp('azure-privatelink', 'Private Link', 'Azure Networking', 'azure', 'Azure Private Link\nPrivate PaaS Endpoint', 'azure-privatelink'),
      makeIconComp('azure-bastion', 'Azure Bastion', 'Azure Networking', 'azure', 'Azure Bastion\nSecure Browser RDP/SSH', 'azure-bastion'),

      // Azure Security
      makeIconComp('azure-entra', 'Microsoft Entra ID', 'Azure Security', 'azure', 'Microsoft Entra ID\nCloud Identity & RBAC', 'azure-entra'),
      makeIconComp('azure-managed-id', 'Managed Identities', 'Azure Security', 'azure', 'Managed Identities\nPasswordless Azure Auth', 'azure-managed-id'),
      makeIconComp('azure-keyvault', 'Key Vault', 'Azure Security', 'azure', 'Azure Key Vault\nKeys, Secrets & Certs', 'azure-keyvault'),
      makeIconComp('azure-defender', 'Defender for Cloud', 'Azure Security', 'azure', 'Defender for Cloud\nCloud Security Posture (CSPM)', 'azure-defender'),
      makeIconComp('azure-sentinel', 'Microsoft Sentinel', 'Azure Security', 'azure', 'Microsoft Sentinel\nCloud-Native SIEM / SOAR', 'azure-sentinel'),
      makeIconComp('azure-nsg', 'Network Security Groups (NSG)', 'Azure Security', 'azure', 'Azure NSG\nSubnet / NIC Packet Filters', 'azure-nsg'),
      makeIconComp('azure-policy', 'Azure Policy', 'Azure Security', 'azure', 'Azure Policy\nCompliance & Governance', 'azure-policy'),

      // Azure Integration
      makeIconComp('azure-apim', 'API Management (APIM)', 'Azure Integration', 'azure', 'Azure API Management\nGateway, Policies & Portal', 'azure-apim'),
      makeIconComp('azure-servicebus', 'Service Bus', 'Azure Integration', 'azure', 'Azure Service Bus\nEnterprise Message Broker', 'azure-servicebus'),
      makeIconComp('azure-eventgrid', 'Event Grid', 'Azure Integration', 'azure', 'Azure Event Grid\nServerless Event Routing', 'azure-eventgrid'),
      makeIconComp('azure-eventhubs', 'Event Hubs', 'Azure Integration', 'azure', 'Azure Event Hubs\nBig Data Event Streaming', 'azure-eventhubs'),
      makeIconComp('azure-logicapps', 'Logic Apps', 'Azure Integration', 'azure', 'Azure Logic Apps\nAutomated Workflows', 'azure-logicapps'),

      // Azure Monitoring
      makeIconComp('azure-monitor', 'Azure Monitor', 'Azure Monitoring', 'azure', 'Azure Monitor\nFull-Stack Observability', 'azure-monitor'),
      makeIconComp('azure-appinsights', 'Application Insights', 'Azure Monitoring', 'azure', 'App Insights\nAPM Application Telemetry', 'azure-appinsights'),
      makeIconComp('azure-loganalytics', 'Log Analytics', 'Azure Monitoring', 'azure', 'Log Analytics\nCentralized KQL Workspace', 'azure-loganalytics'),
      makeIconComp('azure-automation', 'Azure Automation', 'Azure Monitoring', 'azure', 'Azure Automation\nProcess Automation & Runbooks', 'azure-automation'),
      makeIconComp('azure-advisor', 'Azure Advisor', 'Azure Monitoring', 'azure', 'Azure Advisor\nPersonalized Best Practices', 'azure-advisor'),

      // Azure DevOps
      makeIconComp('azure-devops', 'Azure DevOps', 'Azure DevOps', 'azure', 'Azure DevOps\nFull Lifecycle Tooling', 'azure-devops'),
      makeIconComp('azure-pipelines', 'Azure Pipelines', 'Azure DevOps', 'azure', 'Azure Pipelines\nCloud CI/CD Automation', 'azure-pipelines'),
      makeIconComp('azure-repos', 'Azure Repos', 'Azure DevOps', 'azure', 'Azure Repos\nGit Code Repositories', 'azure-repos'),
      makeIconComp('azure-artifacts', 'Azure Artifacts', 'Azure DevOps', 'azure', 'Azure Artifacts\nPackage Feeds (npm, NuGet)', 'azure-artifacts'),
      makeIconComp('azure-acr', 'Container Registry (ACR)', 'Azure DevOps', 'azure', 'Azure ACR\nPrivate Docker Registry', 'azure-acr'),

      // Azure AI/ML
      makeIconComp('azure-openai', 'Azure OpenAI', 'Azure AI/ML', 'azure', 'Azure OpenAI\nEnterprise GPT & LLMs', 'azure-openai'),
      makeIconComp('azure-ai-foundry', 'Azure AI Foundry', 'Azure AI/ML', 'azure', 'Azure AI Foundry\nAgentic AI & Studio Platform', 'azure-ai-foundry'),
      makeIconComp('azure-ai-search', 'Azure AI Search', 'Azure AI/ML', 'azure', 'Azure AI Search\nVector & Semantic Retrieval', 'azure-ai-search'),
      makeIconComp('azure-machine-learning', 'Azure Machine Learning', 'Azure AI/ML', 'azure', 'Azure Machine Learning\nModel Training & MLOps', 'azure-machine-learning'),
      makeIconComp('azure-doc-intel', 'Document Intelligence', 'Azure AI/ML', 'azure', 'Document Intelligence\nAI Document Extraction', 'azure-doc-intel'),

      // Azure Analytics
      makeIconComp('azure-datafactory', 'Azure Data Factory (ADF)', 'Azure Analytics', 'azure', 'Azure Data Factory\nCloud ETL / ELT Pipelines', 'azure-datafactory'),
      makeIconComp('azure-databricks', 'Azure Databricks', 'Azure Analytics', 'azure', 'Azure Databricks\nApache Spark Analytics', 'azure-databricks'),
      makeIconComp('azure-synapse', 'Synapse Analytics', 'Azure Analytics', 'azure', 'Azure Synapse\nEnterprise Data Analytics', 'azure-synapse'),
      makeIconComp('azure-fabric', 'Microsoft Fabric', 'Azure Analytics', 'azure', 'Microsoft Fabric\nUnified Analytics Platform', 'azure-fabric'),
      makeIconComp('azure-streamanalytics', 'Stream Analytics', 'Azure Analytics', 'azure', 'Stream Analytics\nReal-Time Complex Event Processing', 'azure-streamanalytics'),
      makeIconComp('azure-powerbi', 'Power BI', 'Azure Analytics', 'azure', 'Power BI\nInteractive Business BI', 'azure-powerbi'),

      // Azure Hybrid / Migration
      makeIconComp('azure-migrate', 'Azure Migrate', 'Azure Hybrid / Migration', 'azure', 'Azure Migrate\nCentralized Migration Hub', 'azure-migrate'),
      makeIconComp('azure-asr', 'Site Recovery (ASR)', 'Azure Hybrid / Migration', 'azure', 'Azure Site Recovery\nDisaster Recovery & Failover', 'azure-asr'),
      makeIconComp('azure-arc', 'Azure Arc', 'Azure Hybrid / Migration', 'azure', 'Azure Arc\nHybrid & Multi-Cloud Control', 'azure-arc'),

      // Azure IoT
      makeIconComp('azure-iothub', 'Azure IoT Hub', 'Azure IoT', 'azure', 'Azure IoT Hub\nBi-directional Device Messaging', 'azure-iothub'),
      makeIconComp('azure-digitaltwins', 'Azure Digital Twins', 'Azure IoT', 'azure', 'Azure Digital Twins\nSpatial Intelligence Modeling', 'azure-digitaltwins'),

      // ==========================================
      // GENERIC ARCHITECTURE COMPONENTS (provider: 'generic')
      // ==========================================
      makeIconComp('arch-user', 'User / Client', 'Generic Architecture', 'generic', 'User Client\nWeb Browser User', 'generic-user', 165, 64, { resourceShape: 'client' }),
      makeIconComp('arch-browser', 'Web Browser', 'Generic Architecture', 'generic', 'Web Application\nBrowser Client', 'generic-browser', 165, 64, { resourceShape: 'client' }),
      makeIconComp('arch-mobile', 'Mobile Application', 'Generic Architecture', 'generic', 'Mobile Client\niOS & Android App', 'generic-mobile', 165, 64, { resourceShape: 'mobile' }),
      makeIconComp('arch-frontend', 'Frontend Application', 'Generic Architecture', 'generic', 'Frontend Service\nSingle Page App (SPA)', 'generic-frontend', 165, 64),
      makeIconComp('arch-backend', 'Backend Service', 'Generic Architecture', 'generic', 'Backend Service\nApplication API Server', 'generic-backend', 165, 64),
      makeIconComp('arch-api', 'API Endpoint', 'Generic Architecture', 'generic', 'API Endpoint\nREST / GraphQL API', 'generic-api', 165, 64),
      makeIconComp('arch-microservice', 'Microservice', 'Generic Architecture', 'generic', 'Microservice\nDomain Microservice', 'generic-microservice', 165, 64),
      makeIconComp('arch-external', 'External Service', 'Generic Architecture', 'generic', 'External Service\nPartner REST API', 'generic-external', 165, 64, { resourceShape: 'cloud' }),
      makeIconComp('arch-thirdparty', 'Third-Party API', 'Generic Architecture', 'generic', 'Third-Party API\nExternal SaaS Service', 'generic-thirdparty', 165, 64),
      makeIconComp('arch-reverseproxy', 'Reverse Proxy', 'Generic Architecture', 'generic', 'Reverse Proxy\nNginx / Envoy / Traefik', 'generic-reverseproxy', 165, 64),
      makeIconComp('arch-loadbalancer', 'Load Balancer', 'Generic Architecture', 'generic', 'Load Balancer\nTraffic Distributor (L4/L7)', 'generic-loadbalancer', 165, 64),
      makeIconComp('arch-apigateway', 'API Gateway', 'Generic Architecture', 'generic', 'API Gateway\nAuth & Routing Ingress', 'generic-gateway', 165, 64),
      makeIconComp('arch-webserver', 'Web Server', 'Generic Architecture', 'generic', 'Web Server\nHTTP Proxy Host', 'generic-webserver', 165, 64, { resourceShape: 'server' }),
      makeIconComp('arch-appserver', 'Application Server', 'Generic Architecture', 'generic', 'Application Server\nApp Runtime Host', 'generic-appserver', 165, 64, { resourceShape: 'server' }),
      makeIconComp('arch-database', 'Database', 'Generic Architecture', 'generic', 'Relational Database\nSQL Data Store', 'generic-database', 165, 70, { resourceShape: 'cyl' }),
      makeIconComp('arch-cache', 'In-Memory Cache', 'Generic Architecture', 'generic', 'Cache Tier\nRedis Key-Value Cache', 'generic-cache', 165, 70, { resourceShape: 'cyl' }),
      makeIconComp('arch-messagequeue', 'Message Queue', 'Generic Architecture', 'generic', 'Message Queue\nFIFO Task Buffer', 'generic-queue', 165, 64, { resourceShape: 'queue' }),
      makeIconComp('arch-messagebroker', 'Message Broker', 'Generic Architecture', 'generic', 'Message Broker\nRabbitMQ / Kafka PubSub', 'generic-messagebroker', 165, 64, { resourceShape: 'queue' }),
      makeIconComp('arch-eventbus', 'Event Bus', 'Generic Architecture', 'generic', 'Event Bus\nDecoupled Event Pipeline', 'generic-eventbus', 165, 64),
      makeIconComp('arch-worker', 'Background Worker', 'Generic Architecture', 'generic', 'Background Worker\nAsync Job Processor', 'generic-worker', 165, 64),
      makeIconComp('arch-scheduler', 'Scheduler', 'Generic Architecture', 'generic', 'Task Scheduler\nCron / Timer Triggers', 'generic-scheduler', 165, 64),
      makeIconComp('arch-filestorage', 'File Storage', 'Generic Architecture', 'generic', 'File Storage\nNFS Shared Volume', 'generic-filestorage', 165, 68, { resourceShape: 'storage' }),
      makeIconComp('arch-objectstorage', 'Object Storage', 'Generic Architecture', 'generic', 'Object Storage\nBlob Storage Bucket', 'generic-objectstorage', 165, 68, { resourceShape: 'storage' }),
      makeIconComp('arch-cdn', 'CDN Edge', 'Generic Architecture', 'generic', 'CDN Edge Node\nGlobal Asset Caching', 'generic-cdn', 165, 64),
      makeIconComp('arch-idp', 'Identity Provider (IdP)', 'Generic Architecture', 'generic', 'Identity Provider\nOIDC / SAML SSO / Keycloak', 'generic-idp', 165, 64),
      makeIconComp('arch-auth', 'Authentication / AuthZ', 'Generic Architecture', 'generic', 'Auth Service\nOAuth2 / JWT Token Validation', 'generic-auth', 165, 64),
      makeIconComp('arch-firewall', 'Firewall', 'Generic Architecture', 'generic', 'Network Firewall\nPacket Filtering & Security', 'generic-firewall', 165, 64),
      makeIconComp('arch-internet', 'Internet', 'Generic Architecture', 'generic', 'Public Internet\nExternal Web Network', 'generic-internet', 165, 64, { resourceShape: 'cloud' }),
      makeIconComp('arch-vpn', 'VPN Gateway', 'Generic Architecture', 'generic', 'VPN Gateway\nEncrypted Tunnel Network', 'generic-vpn', 165, 64),
      makeIconComp('arch-datacenter', 'On-Premises Datacenter', 'Generic Architecture', 'generic', 'On-Premises DC\nCorporate Infrastructure', 'generic-datacenter', 165, 64),
      makeIconComp('arch-k8s', 'Kubernetes Cluster', 'Generic Architecture', 'generic', 'Kubernetes Cluster\nContainer Orchestration', 'generic-k8s', 165, 64),
      makeIconComp('arch-container', 'Container', 'Generic Architecture', 'generic', 'Container Host\nDocker / OCI Microservice', 'generic-container', 165, 64),
      makeIconComp('arch-server', 'Dedicated Server', 'Generic Architecture', 'generic', 'Dedicated Server\nBare-Metal Compute Host', 'generic-server', 165, 64, { resourceShape: 'server' }),
      makeIconComp('arch-vm', 'Virtual Machine', 'Generic Architecture', 'generic', 'Virtual Machine\nGuest OS Hypervisor Instance', 'generic-vm', 165, 64),
      makeIconComp('arch-monitoring', 'Monitoring', 'Generic Architecture', 'generic', 'Monitoring\nPrometheus / Grafana Observability', 'generic-monitoring', 165, 64),
      makeIconComp('arch-logging', 'Log Aggregator', 'Generic Architecture', 'generic', 'Log Aggregator\nELK / Loki Centralized Logs', 'generic-logging', 165, 64),
      makeIconComp('arch-backup', 'Backup System', 'Generic Architecture', 'generic', 'Backup System\nSnapshots & Retention', 'generic-backup', 165, 64),
      makeIconComp('arch-dr', 'Disaster Recovery (DR)', 'Generic Architecture', 'generic', 'Disaster Recovery\nStandby Secondary Region', 'generic-dr', 165, 64),

      // ==========================================
      // CONTAINERS & BOUNDARIES (provider: 'generic')
      // ==========================================
      {
        id: 'arch-boundary-cloud',
        name: 'Cloud Boundary',
        group: 'Containers & Boundaries',
        provider: 'generic',
        preview: '<rect x="6" y="6" width="48" height="26" rx="4" fill="rgba(26,26,26,0.02)" stroke="#1a1a1a" stroke-width="1" stroke-dasharray="4 2"/><text x="10" y="14" font-size="7" font-weight="600" fill="#1a1a1a">Cloud</text>',
        create: (x, y) => createZone(x, y, 520, 360, 'Cloud Infrastructure Boundary (Global)')
      },
      {
        id: 'arch-boundary-region',
        name: 'Region Boundary',
        group: 'Containers & Boundaries',
        provider: 'generic',
        preview: '<rect x="6" y="6" width="48" height="26" rx="4" fill="rgba(26,26,26,0.02)" stroke="#1a1a1a" stroke-width="1" stroke-dasharray="4 2"/><text x="10" y="14" font-size="7" font-weight="600" fill="#1a1a1a">Region</text>',
        create: (x, y) => createZone(x, y, 480, 320, 'Region (Primary Region)')
      },
      {
        id: 'arch-boundary-az',
        name: 'Availability Zone',
        group: 'Containers & Boundaries',
        provider: 'generic',
        preview: '<rect x="6" y="6" width="48" height="26" rx="4" fill="rgba(26,26,26,0.02)" stroke="#1a1a1a" stroke-width="1" stroke-dasharray="4 2"/><text x="10" y="14" font-size="7" font-weight="600" fill="#1a1a1a">AZ</text>',
        create: (x, y) => createZone(x, y, 440, 260, 'Availability Zone (AZ 1)')
      },
      {
        id: 'arch-boundary-public-subnet',
        name: 'Public Subnet Zone',
        group: 'Containers & Boundaries',
        provider: 'generic',
        preview: '<rect x="6" y="6" width="48" height="26" rx="4" fill="rgba(26,26,26,0.02)" stroke="#1a1a1a" stroke-width="1" stroke-dasharray="4 2"/><text x="10" y="14" font-size="6" font-weight="600" fill="#1a1a1a">Public</text>',
        create: (x, y) => createZone(x, y, 400, 220, 'Public Subnet (DMZ / Ingress Tier)')
      },
      {
        id: 'arch-boundary-private-subnet',
        name: 'Private Subnet Zone',
        group: 'Containers & Boundaries',
        provider: 'generic',
        preview: '<rect x="6" y="6" width="48" height="26" rx="4" fill="rgba(26,26,26,0.02)" stroke="#1a1a1a" stroke-width="1" stroke-dasharray="4 2"/><text x="10" y="14" font-size="6" font-weight="600" fill="#1a1a1a">Private</text>',
        create: (x, y) => createZone(x, y, 400, 220, 'Private Subnet (Application Tier)')
      },
      {
        id: 'arch-boundary-k8s',
        name: 'Kubernetes Cluster Zone',
        group: 'Containers & Boundaries',
        provider: 'generic',
        preview: '<rect x="6" y="6" width="48" height="26" rx="4" fill="rgba(26,26,26,0.02)" stroke="#1a1a1a" stroke-width="1" stroke-dasharray="4 2"/><text x="10" y="14" font-size="6" font-weight="600" fill="#1a1a1a">K8s</text>',
        create: (x, y) => createZone(x, y, 460, 280, 'Kubernetes Cluster (production-cluster)')
      },
      // Legacy backward-compatibility zone
      {
        id: 'arch-vpc',
        name: 'VPC / Subnet Zone (Legacy)',
        group: 'Containers & Boundaries',
        provider: 'generic',
        preview: '<rect x="6" y="6" width="48" height="26" rx="4" fill="rgba(26,26,26,0.02)" stroke="#1a1a1a" stroke-width="1" stroke-dasharray="4 2"/><text x="10" y="14" font-size="7" font-weight="600" fill="#1a1a1a">VPC</text>',
        create: (x, y) => createZone(x, y, 460, 280, 'VPC · Private Subnet (10.0.0.0/16)')
      }
    ]
  },

  // 2. Flowchart
  flowchart: {
    id: 'flowchart',
    name: 'Flowchart',
    description: 'Process flows, decision logic, and algorithmic workflows',
    templateKey: 'Flowchart',
    components: [
      {
        id: 'flow-terminator',
        name: 'Terminator (Start / End)',
        group: 'Flow Elements',
        preview: `<rect x="8" y="9" width="44" height="20" rx="10" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/>`,
        create: (x, y) => createBox(x, y, 140, 50, 'Start', 'round', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a',
          sw: 1.2
        })
      },
      {
        id: 'flow-process',
        name: 'Process Step',
        group: 'Flow Elements',
        preview: `<rect x="8" y="9" width="44" height="20" rx="3" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/>`,
        create: (x, y) => createBox(x, y, 160, 60, 'Process Step\nExecute operation', 'rect', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a',
          sw: 1.2
        })
      },
      {
        id: 'flow-decision',
        name: 'Decision',
        group: 'Flow Elements',
        preview: `<polygon points="30,8 52,19 30,30 8,19" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/>`,
        create: (x, y) => createBox(x, y, 170, 95, 'Is Valid?\nCheck condition', 'diamond', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a',
          sw: 1.2
        })
      },
      {
        id: 'flow-io',
        name: 'Input / Output (Data)',
        group: 'Flow Elements',
        preview: `<polygon points="14,9 52,9 46,29 8,29" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/>`,
        create: (x, y) => createBox(x, y, 160, 60, 'User Input\nRead data payload', 'parallelogram', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a',
          sw: 1.2
        })
      },
      {
        id: 'flow-subroutine',
        name: 'Predefined Process',
        group: 'Specialized Steps',
        preview: `<rect x="8" y="9" width="44" height="20" rx="2" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><line x1="14" y1="9" x2="14" y2="29" stroke="#1a1a1a"/><line x1="46" y1="9" x2="46" y2="29" stroke="#1a1a1a"/>`,
        create: (x, y) => createBox(x, y, 170, 60, 'Subroutine\nCall external module', 'subroutine', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a',
          sw: 1.2
        })
      },
      {
        id: 'flow-document',
        name: 'Document / Report',
        group: 'Specialized Steps',
        preview: `<path d="M10 9h40v14c-10-4-20 4-40 0z" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/>`,
        create: (x, y) => createBox(x, y, 150, 70, 'Generate Report\nPDF / Invoice', 'document', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a',
          sw: 1.2
        })
      },
      {
        id: 'flow-database',
        name: 'Database Storage',
        group: 'Specialized Steps',
        preview: `<path d="M14 11a16 4 0 0 1 32 0v16a16 4 0 0 1 -32 0z" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><path d="M14 11a16 4 0 0 0 32 0" fill="none" stroke="#1a1a1a"/>`,
        create: (x, y) => createBox(x, y, 140, 70, 'Save to DB\nPersist record', 'cyl', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a',
          sw: 1.2
        })
      },
      {
        id: 'flow-connector',
        name: 'On-Page Connector',
        group: 'Connectors',
        preview: `<circle cx="30" cy="19" r="10" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><text x="30" y="22" font-size="8" font-weight="600" text-anchor="middle" fill="#1a1a1a">A</text>`,
        create: (x, y) => createBox(x, y, 48, 48, 'A', 'ellipse', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a',
          sw: 1.2,
          fs: 14
        })
      },
      {
        id: 'flow-manual',
        name: 'Manual Operation',
        group: 'Specialized Steps',
        preview: `<polygon points="12,9 48,9 42,29 18,29" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/>`,
        create: (x, y) => createBox(x, y, 160, 60, 'Manual Input\nKeyboard / Scan', 'trapezoid', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a',
          sw: 1.2
        })
      },
      {
        id: 'flow-multidoc',
        name: 'Multi-Document',
        group: 'Specialized Steps',
        preview: `<path d="M14 7h36v12c-9-3-18 3-36 0z" fill="none" stroke="#1a1a1a" stroke-width="1" opacity="0.4"/><path d="M10 11h36v12c-9-3-18 3-36 0z" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/>`,
        create: (x, y) => createBox(x, y, 160, 72, 'Multi-Document\nBatch Invoices', 'multi-document', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a',
          sw: 1.2
        })
      },
      {
        id: 'flow-delay',
        name: 'Delay / Wait',
        group: 'Specialized Steps',
        preview: `<path d="M12 9h24a10 10 0 0 1 0 20h-24z" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/>`,
        create: (x, y) => createBox(x, y, 140, 54, 'Delay\nWait for Response', 'delay', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a',
          sw: 1.2
        })
      },
      {
        id: 'flow-prep',
        name: 'Preparation / Setup',
        group: 'Specialized Steps',
        preview: `<polygon points="14,10 46,10 52,19 46,28 14,28 8,19" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/>`,
        create: (x, y) => createBox(x, y, 150, 56, 'Initialize Config\nSet variables & state', 'prep', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a',
          sw: 1.2
        })
      },
      {
        id: 'flow-collate',
        name: 'Collate / Merge',
        group: 'Specialized Steps',
        preview: `<polygon points="12,10 48,10 12,28 48,28" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/>`,
        create: (x, y) => createBox(x, y, 140, 56, 'Collate Data\nMerge payload streams', 'collate', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a',
          sw: 1.2
        })
      },
      {
        id: 'flow-input',
        name: 'Manual Data Input',
        group: 'Specialized Steps',
        preview: `<polygon points="12,12 48,8 48,28 12,28" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/>`,
        create: (x, y) => createBox(x, y, 160, 56, 'Manual Input\nKeyboard / Scan Entry', 'trapezoid', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a',
          sw: 1.2
        })
      },
      {
        id: 'flow-merge',
        name: 'Merge Junction',
        group: 'Connectors',
        preview: `<circle cx="30" cy="19" r="10" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><path d="M26 15l4 4-4 4m4-4h-8" stroke="#1a1a1a" stroke-width="1.2"/>`,
        create: (x, y) => createBox(x, y, 44, 44, '▼', 'ellipse', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a',
          sw: 1.2,
          fs: 14
        })
      },
      {
        id: 'flow-or',
        name: 'Logical OR Node',
        group: 'Connectors',
        preview: `<circle cx="30" cy="19" r="10" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><path d="M30 13v12M24 19h12" stroke="#1a1a1a" stroke-width="1.2"/>`,
        create: (x, y) => createBox(x, y, 44, 44, '+', 'ellipse', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a',
          sw: 1.2,
          fs: 16
        })
      },
      {
        id: 'flow-display',
        name: 'Display / Screen',
        group: 'Specialized Steps',
        preview: `<path d="M12 11h36c6 4 6 12 0 16h-36l6-8z" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/>`,
        create: (x, y) => createBox(x, y, 160, 60, 'Display Alert\nShow UI notification', 'round', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a',
          sw: 1.2
        })
      },
      {
        id: 'flow-offpage',
        name: 'Off-Page Connector',
        group: 'Connectors',
        preview: `<polygon points="18,8 42,8 42,22 30,32 18,22" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/>`,
        create: (x, y) => createBox(x, y, 70, 60, 'Page 2\n[A]', 'offpage', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a',
          sw: 1.2,
          fs: 11
        })
      }
    ]
  },

  // 3. Sequence
  sequence: {
    id: 'sequence',
    name: 'Sequence',
    description: 'Time-ordered object interactions, message exchange, and activation lifelines',
    templateKey: 'Sequence',
    components: [
      {
        id: 'seq-actor',
        name: 'Actor / User',
        group: 'Participants',
        preview: `<rect x="12" y="8" width="36" height="16" rx="3" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><line x1="30" y1="24" x2="30" y2="34" stroke="#1a1a1a" stroke-dasharray="2 2"/>`,
        create: (x, y) => createLifeline(x, y, 'User\n(Client)', 360, {
          stroke: '#1a1a1a',
          fill: '#ffffff'
        })
      },
      {
        id: 'seq-lifeline',
        name: 'Service Lifeline',
        group: 'Participants',
        preview: `<rect x="10" y="8" width="40" height="16" rx="3" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><line x1="30" y1="24" x2="30" y2="34" stroke="#1a1a1a" stroke-dasharray="2 2"/>`,
        create: (x, y) => createLifeline(x, y, 'AuthService', 360, {
          stroke: '#1a1a1a',
          fill: '#ffffff'
        })
      },
      {
        id: 'seq-db-lifeline',
        name: 'Database Lifeline',
        group: 'Participants',
        preview: `<rect x="10" y="8" width="40" height="16" rx="3" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><line x1="30" y1="24" x2="30" y2="34" stroke="#1a1a1a" stroke-dasharray="2 2"/>`,
        create: (x, y) => createLifeline(x, y, 'Database', 360, {
          stroke: '#1a1a1a',
          fill: '#ffffff'
        })
      },
      {
        id: 'seq-activation',
        name: 'Activation Bar',
        group: 'Participants',
        preview: `<line x1="30" y1="4" x2="30" y2="34" stroke="#1a1a1a" stroke-width="1.2" stroke-dasharray="3 2"/><rect x="25" y="10" width="10" height="18" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/>`,
        create: (x, y) => createBox(x, y, 16, 120, '', 'rect', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a',
          sw: 1.2
        })
      },
      {
        id: 'seq-destruction',
        name: 'Destruction Marker (✕)',
        group: 'Participants',
        preview: `<line x1="30" y1="4" x2="30" y2="20" stroke="#1a1a1a" stroke-width="1.2" stroke-dasharray="3 2"/><path d="M22 22l16 16M38 22l-16 16" stroke="#1a1a1a" stroke-width="2"/>`,
        create: (x, y) => createBox(x, y, 28, 28, '', 'destruction', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a',
          sw: 1.5
        })
      },
      {
        id: 'seq-sync-msg',
        name: 'Sync Message',
        group: 'Messages',
        preview: `<line x1="8" y1="19" x2="48" y2="19" stroke="#1a1a1a" stroke-width="1.2"/><polygon points="48,19 40,16 40,22" fill="#1a1a1a"/>`,
        create: (x, y) => ({
          t: 'line',
          id: nid(),
          route: 'straight',
          p: [[x, y], [x + 200, y]],
          stroke: '#1a1a1a',
          sw: 1.2,
          dash: '',
          h1: 'none',
          h2: 'arrow',
          label: 'POST /api/login',
          mid: 0.5
        })
      },
      {
        id: 'seq-async-msg',
        name: 'Async Message',
        group: 'Messages',
        preview: `<line x1="8" y1="19" x2="48" y2="19" stroke="#1a1a1a" stroke-width="1.2"/><path d="M42 15l6 4-6 4" fill="none" stroke="#1a1a1a" stroke-width="1.2"/>`,
        create: (x, y) => ({
          t: 'line',
          id: nid(),
          route: 'straight',
          p: [[x, y], [x + 200, y]],
          stroke: '#1a1a1a',
          sw: 1.2,
          dash: '',
          h1: 'none',
          h2: 'open',
          label: 'emitEvent(UserLoggedIn)',
          mid: 0.5
        })
      },
      {
        id: 'seq-reply-msg',
        name: 'Reply / Return',
        group: 'Messages',
        preview: `<line x1="8" y1="19" x2="48" y2="19" stroke="#1a1a1a" stroke-width="1.2" stroke-dasharray="3 3"/><path d="M42 15l6 4-6 4" fill="none" stroke="#1a1a1a" stroke-width="1.2"/>`,
        create: (x, y) => ({
          t: 'line',
          id: nid(),
          route: 'straight',
          p: [[x, y], [x + 200, y]],
          stroke: '#1a1a1a',
          sw: 1.2,
          dash: 'dashed',
          h1: 'none',
          h2: 'open',
          label: '200 OK + JWT Token',
          mid: 0.5
        })
      },
      {
        id: 'seq-alt-frame',
        name: 'Alt / Condition Frame',
        group: 'Fragments',
        preview: `<rect x="6" y="6" width="48" height="26" rx="2" fill="none" stroke="#1a1a1a" stroke-width="1.2"/><polygon points="6,6 20,6 24,13 6,13" fill="#1a1a1a" fill-opacity="0.08"/><text x="9" y="11" font-size="6" font-weight="700" fill="#1a1a1a">alt</text>`,
        create: (x, y) => createBox(x, y, 320, 160, 'alt [valid credentials]', 'frame', {
          fill: 'rgba(26, 26, 26, 0.02)',
          stroke: '#1a1a1a',
          sw: 1
        })
      },
      {
        id: 'seq-loop-frame',
        name: 'Loop Frame',
        group: 'Fragments',
        preview: `<rect x="6" y="6" width="48" height="26" rx="2" fill="none" stroke="#1a1a1a" stroke-width="1.2"/><polygon points="6,6 22,6 26,13 6,13" fill="#1a1a1a" fill-opacity="0.08"/><text x="8" y="11" font-size="6" font-weight="700" fill="#1a1a1a">loop</text>`,
        create: (x, y) => createBox(x, y, 320, 140, 'loop [for each item]', 'frame', {
          fill: 'rgba(26, 26, 26, 0.02)',
          stroke: '#1a1a1a',
          sw: 1
        })
      },
      {
        id: 'seq-self-msg',
        name: 'Self Message (Loopback)',
        group: 'Messages',
        preview: `<path d="M12 14h24v12h-24" fill="none" stroke="#1a1a1a" stroke-width="1.2"/><polygon points="12,26 18,23 18,29" fill="#1a1a1a"/>`,
        create: (x, y) => ({
          t: 'line',
          id: nid(),
          route: 'poly',
          p: [[x, y], [x + 50, y], [x + 50, y + 30], [x, y + 30]],
          stroke: '#1a1a1a',
          sw: 1.2,
          dash: '',
          h1: 'none',
          h2: 'arrow',
          label: 'verifySignature()',
          mid: 0.5
        })
      },
      {
        id: 'seq-critical',
        name: 'Critical Region Frame',
        group: 'Fragments',
        preview: `<rect x="6" y="6" width="48" height="26" rx="2" fill="none" stroke="#1a1a1a" stroke-width="1.2"/><polygon points="6,6 26,6 30,13 6,13" fill="#1a1a1a" fill-opacity="0.08"/><text x="8" y="11" font-size="5" font-weight="700" fill="#1a1a1a">crit</text>`,
        create: (x, y) => createBox(x, y, 320, 140, 'critical [atomic lock]', 'frame', {
          fill: 'rgba(26, 26, 26, 0.02)',
          stroke: '#1a1a1a',
          sw: 1
        })
      },
      {
        id: 'seq-par-frame',
        name: 'Parallel (Par) Frame',
        group: 'Fragments',
        preview: `<rect x="6" y="6" width="48" height="26" rx="2" fill="none" stroke="#1a1a1a" stroke-width="1.2"/><polygon points="6,6 22,6 26,13 6,13" fill="#1a1a1a" fill-opacity="0.08"/><text x="9" y="11" font-size="6" font-weight="700" fill="#1a1a1a">par</text>`,
        create: (x, y) => createBox(x, y, 320, 150, 'par [concurrent tasks]', 'frame', {
          fill: 'rgba(26, 26, 26, 0.02)',
          stroke: '#1a1a1a',
          sw: 1
        })
      },
      {
        id: 'seq-opt-frame',
        name: 'Optional (Opt) Frame',
        group: 'Fragments',
        preview: `<rect x="6" y="6" width="48" height="26" rx="2" fill="none" stroke="#1a1a1a" stroke-width="1.2"/><polygon points="6,6 22,6 26,13 6,13" fill="#1a1a1a" fill-opacity="0.08"/><text x="9" y="11" font-size="6" font-weight="700" fill="#1a1a1a">opt</text>`,
        create: (x, y) => createBox(x, y, 320, 130, 'opt [has discount coupon]', 'frame', {
          fill: 'rgba(26, 26, 26, 0.02)',
          stroke: '#1a1a1a',
          sw: 1
        })
      },
      {
        id: 'seq-break-frame',
        name: 'Break (Exception) Frame',
        group: 'Fragments',
        preview: `<rect x="6" y="6" width="48" height="26" rx="2" fill="none" stroke="#1a1a1a" stroke-width="1.2"/><polygon points="6,6 26,6 30,13 6,13" fill="#1a1a1a" fill-opacity="0.08"/><text x="8" y="11" font-size="5" font-weight="700" fill="#1a1a1a">brk</text>`,
        create: (x, y) => createBox(x, y, 320, 120, 'break [balance < amount]', 'frame', {
          fill: 'rgba(26, 26, 26, 0.02)',
          stroke: '#1a1a1a',
          sw: 1
        })
      },
      {
        id: 'seq-found-msg',
        name: 'Found Message (Inbound)',
        group: 'Messages',
        preview: `<circle cx="10" cy="19" r="4" fill="#1a1a1a"/><line x1="14" y1="19" x2="48" y2="19" stroke="#1a1a1a" stroke-width="1.2"/><polygon points="48,19 40,16 40,22" fill="#1a1a1a"/>`,
        create: (x, y) => ({
          t: 'line',
          id: nid(),
          route: 'straight',
          p: [[x, y], [x + 180, y]],
          stroke: '#1a1a1a',
          sw: 1.2,
          dash: '',
          h1: 'circle',
          h2: 'arrow',
          label: 'externalSignal()',
          mid: 0.5
        })
      }
    ]
  },

  // 4. ER / data model
  er: {
    id: 'er',
    name: 'ER / data model',
    description: 'Entity-relationship diagrams (Chen notation & Crow\'s foot logical modeling)',
    templateKey: 'ER / data model',
    components: [
      {
        id: 'er-entity',
        name: 'Entity (Chen)',
        group: 'Chen Notation',
        preview: `<rect x="8" y="10" width="44" height="18" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/>`,
        create: (x, y) => createBox(x, y, 140, 54, 'CUSTOMER', 'rect', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a',
          fs: 13
        })
      },
      {
        id: 'er-weak-entity',
        name: 'Weak Entity',
        group: 'Chen Notation',
        preview: `<rect x="6" y="8" width="48" height="22" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><rect x="10" y="12" width="40" height="14" fill="none" stroke="#1a1a1a" stroke-width="1.2"/>`,
        create: (x, y) => createBox(x, y, 140, 54, 'DEPENDENT', 'weak-entity', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a'
        })
      },
      {
        id: 'er-relationship',
        name: 'Relationship',
        group: 'Chen Notation',
        preview: `<polygon points="30,8 52,19 30,30 8,19" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/>`,
        create: (x, y) => createBox(x, y, 150, 75, 'Places', 'diamond', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a'
        })
      },
      {
        id: 'er-weak-rel',
        name: 'Weak Relationship',
        group: 'Chen Notation',
        preview: `<polygon points="30,7 53,19 30,31 7,19" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><polygon points="30,11 46,19 30,27 14,19" fill="none" stroke="#1a1a1a" stroke-width="1.2"/>`,
        create: (x, y) => createBox(x, y, 150, 75, 'Identifies', 'weak-rel', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a'
        })
      },
      {
        id: 'er-attribute',
        name: 'Attribute',
        group: 'Attributes',
        preview: `<ellipse cx="30" cy="19" rx="22" ry="11" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/>`,
        create: (x, y) => createBox(x, y, 110, 44, 'email', 'ellipse', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a',
          fs: 11
        })
      },
      {
        id: 'er-key-attr',
        name: 'Key Attribute (PK)',
        group: 'Attributes',
        preview: `<ellipse cx="30" cy="19" rx="22" ry="11" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><line x1="18" y1="23" x2="42" y2="23" stroke="#1a1a1a" stroke-width="1.2"/>`,
        create: (x, y) => createBox(x, y, 120, 46, 'id (PK)', 'ellipse', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a',
          fs: 11
        })
      },
      {
        id: 'er-multi-attr',
        name: 'Multivalued Attribute',
        group: 'Attributes',
        preview: `<ellipse cx="30" cy="19" rx="23" ry="12" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><ellipse cx="30" cy="19" rx="18" ry="8" fill="none" stroke="#1a1a1a" stroke-width="1.2"/>`,
        create: (x, y) => createBox(x, y, 120, 50, 'phone_numbers', 'multivalued-attr', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a',
          fs: 11
        })
      },
      {
        id: 'er-crows-table',
        name: "Crow's Foot Entity Table",
        group: "Crow's Foot Notation",
        preview: `<rect x="8" y="7" width="44" height="24" rx="2" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><rect x="8" y="7" width="44" height="8" fill="rgba(26,26,26,0.08)"/><line x1="8" y1="15" x2="52" y2="15" stroke="#1a1a1a" stroke-width="1"/>`,
        create: (x, y) => createTable(x, y, 210, 'Customer\nid | uuid | PK\nfirst_name | text\nlast_name | text\nemail | text | UNIQUE', {
          stroke: '#1a1a1a',
          fill: 'rgba(26, 26, 26, 0.08)',
          tc: '#1a1a1a'
        })
      },
      {
        id: 'er-crows-line-1m',
        name: '1-to-Many Relationship',
        group: "Crow's Foot Notation",
        preview: `<line x1="12" y1="19" x2="48" y2="19" stroke="#1a1a1a" stroke-width="1.2"/><line x1="18" y1="13" x2="18" y2="25" stroke="#1a1a1a" stroke-width="1.2"/><path d="M40 13l8 6-8 6M40 19l8 0" stroke="#1a1a1a" stroke-width="1.2" fill="none"/>`,
        create: (x, y) => ({
          t: 'line',
          id: nid(),
          route: 'elbow',
          p: [[x, y], [x + 180, y]],
          stroke: '#1a1a1a',
          sw: 1.2,
          h1: 'bar',
          h2: 'crow',
          label: 'places',
          mid: 0.5
        })
      },
      {
        id: 'er-derived-attr',
        name: 'Derived Attribute',
        group: 'Attributes',
        preview: `<ellipse cx="30" cy="19" rx="22" ry="11" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2" stroke-dasharray="3 2"/>`,
        create: (x, y) => createBox(x, y, 110, 44, 'age (calc)', 'ellipse', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a',
          dash: 'dashed',
          fs: 11
        })
      },
      {
        id: 'er-assoc-entity',
        name: 'Associative Entity',
        group: 'Chen Notation',
        preview: `<rect x="8" y="9" width="44" height="20" rx="3" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><polygon points="30,11 48,19 30,27 12,19" fill="none" stroke="#1a1a1a" stroke-width="1.2"/>`,
        create: (x, y) => createBox(x, y, 150, 70, 'ORDER_ITEM\n(quantity, price)', 'associative-entity', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a'
        })
      },
      {
        id: 'er-crows-line-11',
        name: '1-to-1 Relationship',
        group: "Crow's Foot Notation",
        preview: `<line x1="12" y1="19" x2="48" y2="19" stroke="#1a1a1a" stroke-width="1.2"/><line x1="18" y1="13" x2="18" y2="25" stroke="#1a1a1a" stroke-width="1.2"/><line x1="42" y1="13" x2="42" y2="25" stroke="#1a1a1a" stroke-width="1.2"/>`,
        create: (x, y) => ({
          t: 'line',
          id: nid(),
          route: 'elbow',
          p: [[x, y], [x + 180, y]],
          stroke: '#1a1a1a',
          sw: 1.2,
          h1: 'bar',
          h2: 'bar',
          label: '1 : 1',
          mid: 0.5
        })
      },
      {
        id: 'er-crows-line-mm',
        name: 'Many-to-Many Relationship',
        group: "Crow's Foot Notation",
        preview: `<line x1="12" y1="19" x2="48" y2="19" stroke="#1a1a1a" stroke-width="1.2"/><path d="M20 13l-8 6 8 6M20 19l-8 0" stroke="#1a1a1a" stroke-width="1.2" fill="none"/><path d="M40 13l8 6-8 6M40 19l8 0" stroke="#1a1a1a" stroke-width="1.2" fill="none"/>`,
        create: (x, y) => ({
          t: 'line',
          id: nid(),
          route: 'elbow',
          p: [[x, y], [x + 180, y]],
          stroke: '#1a1a1a',
          sw: 1.2,
          h1: 'crow',
          h2: 'crow',
          label: 'M : N',
          mid: 0.5
        })
      },
      {
        id: 'er-composite-attr',
        name: 'Composite Attribute',
        group: 'Attributes',
        preview: `<ellipse cx="30" cy="19" rx="22" ry="11" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><line x1="22" y1="23" x2="16" y2="29" stroke="#1a1a1a" stroke-width="1.2"/><line x1="38" y1="23" x2="44" y2="29" stroke="#1a1a1a" stroke-width="1.2"/>`,
        create: (x, y) => createBox(x, y, 120, 48, 'Address\n(street, city, zip)', 'ellipse', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a',
          fs: 11
        })
      },
      {
        id: 'er-cardinality-01',
        name: 'Zero-or-One Relationship',
        group: "Crow's Foot Notation",
        preview: `<line x1="12" y1="19" x2="48" y2="19" stroke="#1a1a1a" stroke-width="1.2"/><circle cx="20" cy="19" r="4" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><line x1="42" y1="13" x2="42" y2="25" stroke="#1a1a1a" stroke-width="1.2"/>`,
        create: (x, y) => ({
          t: 'line',
          id: nid(),
          route: 'elbow',
          p: [[x, y], [x + 180, y]],
          stroke: '#1a1a1a',
          sw: 1.2,
          h1: 'circle',
          h2: 'bar',
          label: '0..1',
          mid: 0.5
        })
      },
      {
        id: 'er-cardinality-0m',
        name: 'Zero-or-Many Relationship',
        group: "Crow's Foot Notation",
        preview: `<line x1="12" y1="19" x2="48" y2="19" stroke="#1a1a1a" stroke-width="1.2"/><circle cx="20" cy="19" r="4" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><path d="M40 13l8 6-8 6M40 19l8 0" stroke="#1a1a1a" stroke-width="1.2" fill="none"/>`,
        create: (x, y) => ({
          t: 'line',
          id: nid(),
          route: 'elbow',
          p: [[x, y], [x + 180, y]],
          stroke: '#1a1a1a',
          sw: 1.2,
          h1: 'circle',
          h2: 'crow',
          label: '0..N',
          mid: 0.5
        })
      },
      {
        id: 'er-isa',
        name: 'Generalization (IS-A)',
        group: 'Chen Notation',
        preview: `<polygon points="30,9 48,29 12,29" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><text x="30" y="25" font-size="7" font-weight="700" text-anchor="middle" fill="#1a1a1a">IS-A</text>`,
        create: (x, y) => createBox(x, y, 70, 60, 'IS-A', 'isa-tri', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a',
          fs: 11
        })
      }
    ]
  },

  // 5. Timeline
  timeline: {
    id: 'timeline',
    name: 'Timeline',
    description: 'Roadmaps, release schedules, phase bars, and milestone tracking',
    templateKey: 'Timeline',
    components: [
      {
        id: 'time-milestone',
        name: 'Milestone Checkpoint',
        group: 'Milestones & Events',
        preview: `<polygon points="30,8 48,19 30,30 12,19" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/>`,
        create: (x, y) => createBox(x, y, 140, 70, 'Milestone M1\nBeta Release\n2026-Q1', 'milestone', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a'
        })
      },
      {
        id: 'time-phase',
        name: 'Phase / Interval Bar',
        group: 'Phases & Duration',
        preview: `<rect x="6" y="10" width="48" height="18" rx="9" fill="rgba(26,26,26,0.06)" stroke="#1a1a1a" stroke-width="1.2"/><text x="14" y="22" font-size="7" fill="#1a1a1a">Phase</text>`,
        create: (x, y) => createBox(x, y, 220, 50, 'Phase 1: Architecture & Design\nDuration: 3 Weeks', 'phase', {
          stroke: '#1a1a1a',
          fill: 'rgba(26, 26, 26, 0.04)',
          tc: '#1a1a1a'
        })
      },
      {
        id: 'time-event-pin',
        name: 'Event Pin Marker',
        group: 'Milestones & Events',
        preview: `<circle cx="30" cy="14" r="5" fill="#1a1a1a"/><line x1="30" y1="19" x2="30" y2="30" stroke="#1a1a1a" stroke-width="1.5"/>`,
        create: (x, y) => createBox(x, y, 120, 60, 'Security Audit\nApproved', 'event-pin', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a'
        })
      },
      {
        id: 'time-date-marker',
        name: 'Date Line (Today)',
        group: 'Markers',
        preview: `<line x1="30" y1="6" x2="30" y2="32" stroke="#1a1a1a" stroke-width="1.2" stroke-dasharray="3 2"/><rect x="18" y="6" width="24" height="10" rx="2" fill="#1a1a1a"/><text x="30" y="13" font-size="6" fill="#ffffff" text-anchor="middle">TODAY</text>`,
        create: (x, y) => createBox(x, y, 80, 200, 'TODAY', 'date-line', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a'
        })
      },
      {
        id: 'time-track',
        name: 'Timeline Swimlane Track',
        group: 'Tracks & Organization',
        preview: `<rect x="6" y="8" width="48" height="22" rx="3" fill="none" stroke="#1a1a1a" stroke-width="1.2" stroke-dasharray="3 3"/><rect x="6" y="8" width="16" height="22" fill="#1a1a1a" fill-opacity="0.06"/>`,
        create: (x, y) => createZone(x, y, 640, 100, 'Backend Stream · API & Services')
      },
      {
        id: 'time-callout',
        name: 'Callout Note',
        group: 'Annotations',
        preview: `<rect x="8" y="8" width="44" height="20" rx="2" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><path d="M22 28l4 4 2-4" fill="#ffffff" stroke="#1a1a1a"/>`,
        create: (x, y) => createBox(x, y, 150, 60, 'Note / Dependency\nRequires approval', 'callout', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a'
        })
      },
      {
        id: 'time-progress',
        name: 'Progress Status Bar',
        group: 'Phases & Duration',
        preview: `<rect x="6" y="11" width="48" height="16" rx="8" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><rect x="8" y="13" width="32" height="12" rx="6" fill="#1a1a1a" fill-opacity="0.15"/>`,
        create: (x, y) => createBox(x, y, 220, 44, 'API Integration (75%)\nIn QA Testing', 'progress-bar', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a'
        })
      },
      {
        id: 'time-version-pill',
        name: 'Version Release Pill',
        group: 'Milestones & Events',
        preview: `<rect x="8" y="12" width="44" height="14" rx="7" fill="rgba(26,26,26,0.06)" stroke="#1a1a1a" stroke-width="1.2"/><text x="30" y="22" font-size="7" font-weight="700" text-anchor="middle" fill="#1a1a1a">v2.4.0</text>`,
        create: (x, y) => createBox(x, y, 130, 36, 'v2.4.0 RELEASE', 'round', {
          stroke: '#1a1a1a',
          fill: 'rgba(26, 26, 26, 0.04)',
          tc: '#1a1a1a',
          fs: 11
        })
      },
      {
        id: 'time-blocker',
        name: 'Blocker / Risk Flag',
        group: 'Annotations',
        preview: `<rect x="8" y="8" width="44" height="20" rx="3" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><path d="M14 13h10l-2 4 2 4h-10v5" fill="none" stroke="#1a1a1a" stroke-width="1.2"/>`,
        create: (x, y) => createBox(x, y, 140, 56, 'BLOCKER: API Quota\nAwaiting approval', 'callout', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a',
          fs: 10
        })
      },
      {
        id: 'time-quarter',
        name: 'Quarter Container Zone',
        group: 'Tracks & Organization',
        preview: `<rect x="6" y="6" width="48" height="26" rx="4" fill="rgba(26,26,26,0.02)" stroke="#1a1a1a" stroke-width="1.2" stroke-dasharray="3 2"/><text x="12" y="16" font-size="7" font-weight="700" fill="#1a1a1a">Q1 2026</text>`,
        create: (x, y) => createZone(x, y, 380, 240, 'Q1 2026 · Foundation & Alpha')
      },
      {
        id: 'time-sprint',
        name: 'Agile Sprint Bar',
        group: 'Phases & Duration',
        preview: `<rect x="6" y="10" width="48" height="18" rx="4" fill="rgba(26,26,26,0.06)" stroke="#1a1a1a" stroke-width="1.2"/><text x="12" y="22" font-size="7" font-weight="600" fill="#1a1a1a">Sprint 24</text>`,
        create: (x, y) => createBox(x, y, 180, 48, 'Sprint 42 (2 Weeks)\nAuth & Onboarding', 'round', {
          stroke: '#1a1a1a',
          fill: 'rgba(26, 26, 26, 0.04)',
          tc: '#1a1a1a'
        })
      },
      {
        id: 'time-release-gate',
        name: 'Go / No-Go Decision Gate',
        group: 'Milestones & Events',
        preview: `<polygon points="30,8 50,19 30,30 10,19" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><circle cx="30" cy="19" r="3.5" fill="#1a1a1a"/>`,
        create: (x, y) => createBox(x, y, 150, 80, 'Release Gate G2\nGo / No-Go Decision', 'diamond', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a'
        })
      }
    ]
  },

  // 6. High-Level
  'high-level': {
    id: 'high-level',
    name: 'High-Level',
    description: 'Executive architecture, system stacks, and end-to-end data flow',
    templateKey: 'High-Level',
    components: [
      {
        id: 'hl-client',
        name: 'Client / Source Feed',
        group: 'Clients & Ingress',
        preview: `<rect x="8" y="7" width="44" height="20" rx="3" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><path d="M22 31h16M30 27v4" stroke="#1a1a1a" stroke-width="1.4" stroke-linecap="round"/>`,
        create: (x, y) => createBox(x, y, 170, 70, 'Data Sources\nCensus · Survey · APIs', 'client', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a'
        })
      },
      {
        id: 'hl-person',
        name: 'User / Actor',
        group: 'Clients & Ingress',
        preview: `<rect x="6" y="6" width="48" height="26" rx="4" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><circle cx="30" cy="14" r="4.5" fill="#1a1a1a"/><path d="M22 26c0-4 4-6 8-6s8 2 8 6" fill="#1a1a1a"/>`,
        create: (x, y) => createBox(x, y, 170, 80, 'Banking Customer\n[User / Actor]', 'c4-person', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a'
        })
      },
      {
        id: 'hl-gateway',
        name: 'API Gateway / Ingress',
        group: 'Clients & Ingress',
        preview: `<rect x="6" y="6" width="48" height="26" rx="4" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><rect x="10" y="10" width="12" height="12" rx="2" fill="#1a1a1a" fill-opacity="0.08"/><path d="M13 16h6m-2-2l2 2-2 2" stroke="#1a1a1a" stroke-width="1.1" stroke-linecap="round"/><line x1="13" y1="13" x2="13" y2="19" stroke="#1a1a1a" stroke-width="1.1"/>`,
        create: (x, y) => createBox(x, y, 180, 64, 'API Gateway\nIngress Router', 'gateway-box', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a'
        })
      },
      {
        id: 'hl-etl',
        name: 'Ingestion / ETL Engine',
        group: 'Pipelines & Compute',
        preview: `<rect x="6" y="6" width="48" height="26" rx="4" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><rect x="10" y="10" width="12" height="12" rx="2" fill="#1a1a1a" fill-opacity="0.08"/><polygon points="12,12 20,12 17,16 17,20 15,19 15,16" fill="none" stroke="#1a1a1a" stroke-width="0.9" stroke-linejoin="round"/>`,
        create: (x, y) => createBox(x, y, 180, 64, 'Apache NiFi\nIngestion pipeline', 'etl-box', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a'
        })
      },
      {
        id: 'hl-service',
        name: 'Compute / Service Core',
        group: 'Pipelines & Compute',
        preview: `<rect x="6" y="6" width="48" height="26" rx="4" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><rect x="10" y="10" width="12" height="12" rx="2" fill="#1a1a1a" fill-opacity="0.08"/><circle cx="16" cy="16" r="3" fill="#1a1a1a"/>`,
        create: (x, y) => createBox(x, y, 180, 64, 'dbt Core\nModels & transformations', 'service-box', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a'
        })
      },
      {
        id: 'hl-queue',
        name: 'Event Broker / Queue',
        group: 'Pipelines & Compute',
        preview: `<rect x="8" y="9" width="44" height="20" rx="10" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><line x1="22" y1="9" x2="22" y2="29" stroke="#1a1a1a" stroke-width="1"/><line x1="30" y1="9" x2="30" y2="29" stroke="#1a1a1a" stroke-width="1"/><line x1="38" y1="9" x2="38" y2="29" stroke="#1a1a1a" stroke-width="1"/>`,
        create: (x, y) => createBox(x, y, 180, 64, 'Event Broker\nReal-time stream queue', 'queue', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a'
        })
      },
      {
        id: 'hl-storage',
        name: 'Object Storage Lake',
        group: 'Storage & Query',
        preview: `<rect x="6" y="7" width="48" height="8" rx="2" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><path d="M8 15h44v14a4 4 0 0 1-4 4H12a4 4 0 0 1-4-4z" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/>`,
        create: (x, y) => createBox(x, y, 190, 64, 'MinIO Object Lake\nRaw storage bucket', 'storage', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a'
        })
      },
      {
        id: 'hl-db',
        name: 'Database / SQL Engine',
        group: 'Storage & Query',
        preview: `<ellipse cx="30" cy="11" rx="18" ry="4.5" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><path d="M12 11v16a18 4.5 0 0 0 36 0v-16" fill="none" stroke="#1a1a1a" stroke-width="1.2"/>`,
        create: (x, y) => createBox(x, y, 190, 68, 'Trino Query Engine\nDistributed SQL cluster', 'cyl', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a'
        })
      },
      {
        id: 'hl-cache',
        name: 'Cache / In-Memory Store',
        group: 'Storage & Query',
        preview: `<rect x="6" y="6" width="48" height="26" rx="4" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><rect x="10" y="10" width="12" height="12" rx="2" fill="#1a1a1a" fill-opacity="0.08"/><path d="M13 16h6M13 13h6M13 19h4" stroke="#1a1a1a" stroke-width="1" stroke-linecap="round"/>`,
        create: (x, y) => createBox(x, y, 180, 64, 'Redis Cache\nIn-memory key/value', 'cache-box', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a'
        })
      },
      {
        id: 'hl-dashboard',
        name: 'Analytics / BI Dashboard',
        group: 'Presentation',
        preview: `<rect x="6" y="6" width="48" height="26" rx="4" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><rect x="10" y="10" width="12" height="12" rx="2" fill="#1a1a1a" fill-opacity="0.08"/><circle cx="16" cy="16" r="3.5" fill="none" stroke="#1a1a1a" stroke-width="0.9"/><line x1="16" y1="16" x2="18" y2="14" stroke="#1a1a1a" stroke-width="0.9"/>`,
        create: (x, y) => createBox(x, y, 180, 64, 'Apache Superset\nDashboards & reporting', 'cloudwatch-box', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a'
        })
      },
      {
        id: 'hl-external',
        name: 'External SaaS Platform',
        group: 'Presentation',
        preview: `<rect x="6" y="6" width="48" height="26" rx="4" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2" stroke-dasharray="4 2"/><rect x="10" y="10" width="12" height="12" rx="2" fill="#1a1a1a" fill-opacity="0.08"/><path d="M14 17 a2.5 2.5 0 0 1 4 -2 a2 2 0 0 1 3 2 z" fill="none" stroke="#1a1a1a" stroke-width="0.8"/>`,
        create: (x, y) => createBox(x, y, 180, 64, 'External SaaS API\nThird-party platform', 'external-box', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a',
          dash: '4 3'
        })
      },
      {
        id: 'hl-boundary',
        name: 'System / Stack Boundary',
        group: 'Boundaries',
        preview: `<rect x="6" y="6" width="48" height="26" rx="4" fill="none" stroke="#1a1a1a" stroke-width="1.2" stroke-dasharray="3 2"/><text x="10" y="15" font-size="6" font-weight="600" fill="#1a1a1a">ZONE</text>`,
        create: (x, y) => createZone(x, y, 520, 260, 'SYSTEM BOUNDARY · PLATFORM CORE')
      },
      {
        id: 'hl-security-zone',
        name: 'Security / Auth Perimeter',
        group: 'Boundaries',
        preview: `<rect x="6" y="6" width="48" height="26" rx="4" fill="none" stroke="#1a1a1a" stroke-width="1.2" stroke-dasharray="4 2"/><text x="10" y="15" font-size="6" font-weight="600" fill="#1a1a1a">SEC ZONE</text>`,
        create: (x, y) => createZone(x, y, 520, 260, 'SECURE PERIMETER · DMZ / AUTH', {
          stroke: 'rgba(26, 26, 26, 0.25)',
          dash: 'dashed'
        })
      }
    ]
  },

  // 7. Process
  process: {
    id: 'process',
    name: 'Process',
    description: 'Process flows, swimlane handoffs, and workflow steps',
    templateKey: 'Process',
    components: [
      {
        id: 'proc-swimlane',
        name: 'Process Swimlane',
        group: 'Organization',
        preview: `<rect x="6" y="8" width="48" height="22" rx="3" fill="none" stroke="#1a1a1a" stroke-width="1.2" stroke-dasharray="3 2"/><text x="10" y="16" font-size="6" font-weight="700" fill="#1a1a1a">LANE</text>`,
        create: (x, y) => createZone(x, y, 720, 68, 'TEAM / ACTOR LANE')
      },
      {
        id: 'proc-step-pill',
        name: 'Process Step (Pill)',
        group: 'Activities',
        preview: `<rect x="8" y="9" width="44" height="20" rx="10" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.5"/><text x="18" y="21" font-size="7" fill="#1a1a1a">Step</text>`,
        create: (x, y) => createBox(x, y, 140, 48, '1. Process Step\nAction flow', 'round', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a'
        })
      },
      {
        id: 'proc-step-card',
        name: 'Process Step (Card)',
        group: 'Activities',
        preview: `<rect x="8" y="9" width="44" height="20" rx="3" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.5"/><text x="18" y="21" font-size="7" fill="#1a1a1a">Card</text>`,
        create: (x, y) => createBox(x, y, 150, 56, 'Task Activity\nOperation details', 'rect', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a'
        })
      },
      {
        id: 'proc-decision',
        name: 'Decision / Gateway',
        group: 'Gateways',
        preview: `<polygon points="30,8 52,19 30,30 8,19" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.5"/><text x="27" y="21" font-size="7" fill="#1a1a1a">?</text>`,
        create: (x, y) => createBox(x, y, 140, 74, 'Valid Order?\nCondition check', 'diamond', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a'
        })
      },
      {
        id: 'proc-parallel',
        name: 'Parallel Gateway (AND)',
        group: 'Gateways',
        preview: `<polygon points="30,8 52,19 30,30 8,19" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><path d="M30 13v12M24 19h12" stroke="#1a1a1a" stroke-width="2" stroke-linecap="round"/>`,
        create: (x, y) => createBox(x, y, 70, 70, '', 'bpmn-gateway-and', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a'
        })
      },
      {
        id: 'proc-exclusive',
        name: 'Exclusive Gateway (XOR)',
        group: 'Gateways',
        preview: `<polygon points="30,8 52,19 30,30 8,19" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><path d="M25 14l10 10M35 14l-10 10" stroke="#1a1a1a" stroke-width="2" stroke-linecap="round"/>`,
        create: (x, y) => createBox(x, y, 70, 70, '', 'bpmn-gateway-xor', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a'
        })
      },
      {
        id: 'proc-start',
        name: 'Start Event',
        group: 'Events',
        preview: `<circle cx="30" cy="19" r="11" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.8"/><circle cx="30" cy="19" r="4" fill="#1a1a1a"/>`,
        create: (x, y) => createBox(x, y, 54, 54, 'Order\nReceived', 'bpmn-start', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a',
          fs: 10
        })
      },
      {
        id: 'proc-intermediate',
        name: 'Intermediate Event',
        group: 'Events',
        preview: `<circle cx="30" cy="19" r="13" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><circle cx="30" cy="19" r="10" fill="none" stroke="#1a1a1a" stroke-width="1.2"/>`,
        create: (x, y) => createBox(x, y, 60, 60, 'Catch Event\nSignal / Msg', 'bpmn-intermediate', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a',
          fs: 10
        })
      },
      {
        id: 'proc-timer',
        name: 'Timer Catch Event',
        group: 'Events',
        preview: `<circle cx="30" cy="19" r="13" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><circle cx="30" cy="19" r="10" fill="none" stroke="#1a1a1a" stroke-width="1.2"/><path d="M30 13v6l4 3" stroke="#1a1a1a" stroke-width="1.2" stroke-linecap="round"/>`,
        create: (x, y) => createBox(x, y, 60, 60, 'Wait Timer\n24 Hours', 'bpmn-timer', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a',
          fs: 10
        })
      },
      {
        id: 'proc-end',
        name: 'End / Complete Event',
        group: 'Events',
        preview: `<circle cx="30" cy="19" r="11" fill="#ffffff" stroke="#1a1a1a" stroke-width="3.2"/>`,
        create: (x, y) => createBox(x, y, 54, 54, 'Order\nFulfilled', 'bpmn-end', {
          stroke: '#1a1a1a',
          sw: 3.2,
          fill: '#ffffff',
          tc: '#1a1a1a',
          fs: 10
        })
      },
      {
        id: 'proc-sub',
        name: 'Sub-Process / Handoff',
        group: 'Activities',
        preview: `<rect x="8" y="9" width="44" height="20" rx="3" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.5"/><rect x="26" y="22" width="8" height="5" rx="1" fill="none" stroke="#1a1a1a"/><line x1="30" y1="23" x2="30" y2="26" stroke="#1a1a1a"/><line x1="28" y1="24.5" x2="32" y2="24.5" stroke="#1a1a1a"/>`,
        create: (x, y) => createBox(x, y, 160, 64, 'Fulfill Order\n[Sub-Process]', 'bpmn-sub-process', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a'
        })
      },
      {
        id: 'proc-auto',
        name: 'Automated Service Task',
        group: 'Activities',
        preview: `<rect x="8" y="9" width="44" height="20" rx="3" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.5"/><circle cx="15" cy="15" r="3" fill="none" stroke="#1a1a1a" stroke-width="1.2"/>`,
        create: (x, y) => createBox(x, y, 150, 60, 'Notify Customer\nSend email / SMS', 'bpmn-service-task', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a'
        })
      },
      {
        id: 'proc-user',
        name: 'User / Manual Task',
        group: 'Activities',
        preview: `<rect x="8" y="9" width="44" height="20" rx="3" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.5"/><circle cx="15" cy="15" r="2.5" fill="#1a1a1a"/><path d="M11 22c0-2 2-3 4-3s4 1 4 3" fill="#1a1a1a"/>`,
        create: (x, y) => createBox(x, y, 150, 60, 'Review Request\nManual Approval', 'bpmn-user-task', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a'
        })
      },
      {
        id: 'proc-doc',
        name: 'Data Artifact / Document',
        group: 'Data & Artifacts',
        preview: `<path d="M14 9 h32 v14 c-8 -3, -16 3, -24 0 c-4 -1.5, -6 0, -8 0 z" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/>`,
        create: (x, y) => createBox(x, y, 130, 54, 'Invoice [Doc]\nPDF payload', 'document', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a',
          fs: 11
        })
      }
    ]
  },

  // 8. Database schema
  'database-schema': {
    id: 'database-schema',
    name: 'Database schema',
    description: 'Relational database schemas, tables, primary/foreign keys, and data types',
    templateKey: 'Database schema',
    components: [
      {
        id: 'db-table',
        name: 'Database Table',
        group: 'Tables',
        preview: `<rect x="8" y="7" width="44" height="24" rx="2" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><rect x="8" y="7" width="44" height="8" fill="rgba(26,26,26,0.08)"/><line x1="8" y1="15" x2="52" y2="15" stroke="#1a1a1a" stroke-width="1"/>`,
        create: (x, y) => createTable(x, y, 230, 'users\nid | uuid | PK\nusername | varchar(50) | UNIQUE\nemail | varchar(255)\npassword_hash | text\ncreated_at | timestamp', {
          stroke: '#1a1a1a',
          fill: 'rgba(26, 26, 26, 0.08)',
          tc: '#1a1a1a'
        })
      },
      {
        id: 'db-fk-table',
        name: 'Table with Foreign Keys',
        group: 'Tables',
        preview: `<rect x="8" y="7" width="44" height="24" rx="2" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><rect x="8" y="7" width="44" height="8" fill="rgba(26,26,26,0.08)"/><line x1="8" y1="15" x2="52" y2="15" stroke="#1a1a1a" stroke-width="1"/>`,
        create: (x, y) => createTable(x, y, 230, 'orders\nid | uuid | PK\nuser_id | uuid | FK\ntotal_amount | numeric(10,2)\nstatus | varchar(20)\ncreated_at | timestamp', {
          stroke: '#1a1a1a',
          fill: 'rgba(26, 26, 26, 0.08)',
          tc: '#1a1a1a'
        })
      },
      {
        id: 'db-join-table',
        name: 'Join / Bridge Table',
        group: 'Tables',
        preview: `<rect x="8" y="7" width="44" height="24" rx="2" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><rect x="8" y="7" width="44" height="8" fill="rgba(26,26,26,0.08)"/><line x1="8" y1="15" x2="52" y2="15" stroke="#1a1a1a" stroke-width="1"/>`,
        create: (x, y) => createTable(x, y, 230, 'order_items\nid | uuid | PK\norder_id | uuid | FK\nproduct_id | uuid | FK\nquantity | integer\nunit_price | numeric(10,2)', {
          stroke: '#1a1a1a',
          fill: 'rgba(26, 26, 26, 0.08)',
          tc: '#1a1a1a'
        })
      },
      {
        id: 'db-view',
        name: 'SQL View',
        group: 'Tables',
        preview: `<rect x="8" y="7" width="44" height="24" rx="2" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2" stroke-dasharray="3 2"/><rect x="8" y="7" width="44" height="8" fill="rgba(26,26,26,0.08)"/><line x1="8" y1="15" x2="52" y2="15" stroke="#1a1a1a" stroke-width="1"/>`,
        create: (x, y) => createTable(x, y, 220, 'v_active_user_orders [VIEW]\norder_id | uuid\nusername | varchar\ntotal | numeric', {
          stroke: '#1a1a1a',
          fill: 'rgba(26, 26, 26, 0.08)',
          tc: '#1a1a1a',
          dash: 'dashed'
        })
      },
      {
        id: 'db-rel-fk',
        name: 'Foreign Key (1 to N)',
        group: 'Relationships',
        preview: `<line x1="10" y1="19" x2="48" y2="19" stroke="#1a1a1a" stroke-width="1.2"/><line x1="16" y1="13" x2="16" y2="25" stroke="#1a1a1a" stroke-width="1.2"/><path d="M40 13l8 6-8 6M40 19l8 0" stroke="#1a1a1a" stroke-width="1.2" fill="none"/>`,
        create: (x, y) => ({
          t: 'line',
          id: nid(),
          route: 'elbow',
          p: [[x, y], [x + 180, y]],
          stroke: '#1a1a1a',
          sw: 1.2,
          h1: 'bar',
          h2: 'crow',
          label: 'FK: user_id',
          mid: 0.5
        })
      },
      {
        id: 'db-schema-zone',
        name: 'Schema / Namespace Zone',
        group: 'Boundaries',
        preview: `<rect x="6" y="6" width="48" height="26" rx="4" fill="none" stroke="#1a1a1a" stroke-width="1.2" stroke-dasharray="4 2"/><text x="10" y="14" font-size="7" fill="#1a1a1a">Schema</text>`,
        create: (x, y) => createZone(x, y, 540, 360, 'public schema')
      },
      {
        id: 'db-index-note',
        name: 'Index / Constraint Note',
        group: 'Annotations',
        preview: `<rect x="8" y="8" width="44" height="20" rx="2" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><text x="12" y="20" font-size="7" fill="#1a1a1a">INDEX</text>`,
        create: (x, y) => createBox(x, y, 180, 60, 'INDEX idx_users_email\nCREATE UNIQUE INDEX ON users(email)', 'callout', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a',
          fs: 11
        })
      },
      {
        id: 'db-mat-view',
        name: 'Materialized View',
        group: 'Tables',
        preview: `<rect x="8" y="7" width="44" height="24" rx="2" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><rect x="8" y="7" width="44" height="8" fill="rgba(26,26,26,0.08)"/><line x1="8" y1="15" x2="52" y2="15" stroke="#1a1a1a" stroke-width="1"/>`,
        create: (x, y) => createTable(x, y, 230, 'mv_monthly_sales [MAT VIEW]\nyear_month | varchar(7)\ntotal_sales | numeric(12,2)\nrefreshed_at | timestamp', {
          stroke: '#1a1a1a',
          fill: 'rgba(26, 26, 26, 0.08)',
          tc: '#1a1a1a'
        })
      },
      {
        id: 'db-audit-table',
        name: 'Audit Log Table',
        group: 'Tables',
        preview: `<rect x="8" y="7" width="44" height="24" rx="2" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><rect x="8" y="7" width="44" height="8" fill="rgba(26,26,26,0.08)"/><line x1="8" y1="15" x2="52" y2="15" stroke="#1a1a1a" stroke-width="1"/>`,
        create: (x, y) => createTable(x, y, 230, 'audit_logs [APPEND ONLY]\nid | bigint | PK\nevent_type | varchar(50)\nactor_id | uuid\npayload | jsonb\nrecorded_at | timestamp', {
          stroke: '#1a1a1a',
          fill: 'rgba(26, 26, 26, 0.08)',
          tc: '#1a1a1a'
        })
      },
      {
        id: 'db-rel-11',
        name: '1-to-1 Unique FK',
        group: 'Relationships',
        preview: `<line x1="10" y1="19" x2="48" y2="19" stroke="#1a1a1a" stroke-width="1.2"/><line x1="16" y1="13" x2="16" y2="25" stroke="#1a1a1a" stroke-width="1.2"/><line x1="42" y1="13" x2="42" y2="25" stroke="#1a1a1a" stroke-width="1.2"/>`,
        create: (x, y) => ({
          t: 'line',
          id: nid(),
          route: 'elbow',
          p: [[x, y], [x + 180, y]],
          stroke: '#1a1a1a',
          sw: 1.2,
          h1: 'bar',
          h2: 'bar',
          label: '1 : 1 UNIQUE FK',
          mid: 0.5
        })
      },
      {
        id: 'db-enum-table',
        name: 'Enum / Reference Lookup',
        group: 'Tables',
        preview: `<rect x="8" y="7" width="44" height="24" rx="2" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><rect x="8" y="7" width="44" height="8" fill="rgba(26,26,26,0.08)"/><line x1="8" y1="15" x2="52" y2="15" stroke="#1a1a1a" stroke-width="1"/>`,
        create: (x, y) => createTable(x, y, 210, 'enum_order_status\ncode | varchar(20) | PK\nlabel | varchar(50)\nis_active | boolean', {
          stroke: '#1a1a1a',
          fill: 'rgba(26, 26, 26, 0.08)',
          tc: '#1a1a1a'
        })
      },
      {
        id: 'db-partitioned-table',
        name: 'Partitioned Parent Table',
        group: 'Tables',
        preview: `<rect x="8" y="7" width="44" height="24" rx="2" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><rect x="8" y="7" width="44" height="8" fill="rgba(26,26,26,0.08)"/><line x1="8" y1="15" x2="52" y2="15" stroke="#1a1a1a" stroke-width="1"/>`,
        create: (x, y) => createTable(x, y, 240, 'events [PARTITION BY RANGE]\nevent_id | uuid | PK\ncreated_at | timestamp | PK\npayload | jsonb', {
          stroke: '#1a1a1a',
          fill: 'rgba(26, 26, 26, 0.08)',
          tc: '#1a1a1a'
        })
      },
      {
        id: 'db-rel-01',
        name: 'Zero-to-One Optional FK',
        group: 'Relationships',
        preview: `<line x1="10" y1="19" x2="48" y2="19" stroke="#1a1a1a" stroke-width="1.2"/><circle cx="16" cy="19" r="4" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><line x1="42" y1="13" x2="42" y2="25" stroke="#1a1a1a" stroke-width="1.2"/>`,
        create: (x, y) => ({
          t: 'line',
          id: nid(),
          route: 'elbow',
          p: [[x, y], [x + 180, y]],
          stroke: '#1a1a1a',
          sw: 1.2,
          h1: 'circle',
          h2: 'bar',
          label: '0..1 optional FK',
          mid: 0.5
        })
      },
      {
        id: 'db-trigger-note',
        name: 'Trigger / Stored Proc',
        group: 'Annotations',
        preview: `<rect x="8" y="8" width="44" height="20" rx="2" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><text x="11" y="20" font-size="6" fill="#1a1a1a">TRIGGER</text>`,
        create: (x, y) => createBox(x, y, 200, 60, 'TRIGGER trg_update_timestamp\nBEFORE UPDATE ON users\nEXECUTE FUNCTION update_ts()', 'callout', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a',
          fs: 11
        })
      }
    ]
  }
};
