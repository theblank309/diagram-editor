import { DIAGRAM_TYPES } from '../js/shape-definitions.js';
import { drawElement } from '../js/renderer.js';

const REQUIRED_SERVICES = [
  // Networking
  { name: 'Amazon VPC', group: 'Networking' },
  { name: 'Route 53', group: 'Networking' },
  { name: 'CloudFront', group: 'Networking' },
  { name: 'Application Load Balancer (ALB)', group: 'Networking' },
  { name: 'API Gateway', group: 'Networking' },
  { name: 'NAT Gateway', group: 'Networking' },
  { name: 'VPC Endpoint', group: 'Networking' },
  { name: 'Internet Gateway', group: 'Networking' },
  // Compute
  { name: 'EC2', group: 'Compute' },
  { name: 'Lambda', group: 'Compute' },
  { name: 'ECS', group: 'Compute' },
  { name: 'EKS', group: 'Compute' },
  { name: 'Fargate', group: 'Compute' },
  // Storage
  { name: 'S3', group: 'Storage' },
  { name: 'EBS', group: 'Storage' },
  { name: 'EFS', group: 'Storage' },
  // Databases
  { name: 'RDS', group: 'Databases' },
  { name: 'Aurora', group: 'Databases' },
  { name: 'DynamoDB', group: 'Databases' },
  { name: 'ElastiCache', group: 'Databases' },
  { name: 'OpenSearch Service', group: 'Databases' },
  // Security
  { name: 'IAM', group: 'Security' },
  { name: 'KMS', group: 'Security' },
  { name: 'Secrets Manager', group: 'Security' },
  { name: 'WAF', group: 'Security' },
  { name: 'Shield', group: 'Security' },
  { name: 'Cognito', group: 'Security' },
  { name: 'AWS Certificate Manager (ACM)', group: 'Security' },
  // Messaging / Integration
  { name: 'SQS', group: 'Messaging / Integration' },
  { name: 'SNS', group: 'Messaging / Integration' },
  { name: 'EventBridge', group: 'Messaging / Integration' },
  { name: 'Step Functions', group: 'Messaging / Integration' },
  { name: 'Amazon MQ', group: 'Messaging / Integration' },
  // Monitoring
  { name: 'CloudWatch', group: 'Monitoring' },
  { name: 'CloudTrail', group: 'Monitoring' },
  { name: 'AWS X-Ray', group: 'Monitoring' }
];

console.log('=== VERIFYING USER AWS SERVICES CHECKLIST ===');
const archComponents = DIAGRAM_TYPES.architecture.components;

let missing = 0;
for (const req of REQUIRED_SERVICES) {
  const match = archComponents.find(c => c.name === req.name && c.group === req.group);
  if (!match) {
    console.error(`❌ MISSING: [${req.group}] ${req.name}`);
    missing++;
  } else {
    // Test creating element and rendering
    const el = match.create(100, 100);
    const svg = drawElement(el, '#faf9f7', () => null);
    if (!svg || svg.includes('NaN') || svg.includes('undefined')) {
      console.error(`❌ INVALID SVG: [${req.group}] ${req.name}`);
      missing++;
    } else {
      console.log(`✓ [${req.group}] ${req.name} -> shape: "${el.shape}", SVG length: ${svg.length}`);
    }
  }
}

if (missing > 0) {
  throw new Error(`Failed: ${missing} required AWS services missing or invalid.`);
} else {
  console.log(`\n🎉 ALL ${REQUIRED_SERVICES.length} AWS SERVICES VERIFIED SUCCESSFULLY!`);
}
