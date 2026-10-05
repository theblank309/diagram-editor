/**
 * shape-definitions.js - The 9 Diagram Type Catalogs & Shape Component Registry
 * Contains:
 * 1. Architecture
 * 2. Flowchart
 * 3. Sequence
 * 4. ER / data model
 * 5. Timeline
 * 6. High-Level
 * 7. Process
 * 8. UML class
 * 9. Database schema
 */
import { nid, K, ST } from './config.js';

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
      // 1. Networking
      {
        id: 'arch-vpc-box',
        name: 'Amazon VPC',
        group: 'Networking',
        preview: `<rect x="6" y="6" width="48" height="26" rx="4" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><rect x="10" y="10" width="12" height="12" rx="2" fill="#1a1a1a" fill-opacity="0.08"/><rect x="13" y="13" width="6" height="6" rx="1" fill="none" stroke="#1a1a1a" stroke-width="0.9"/><circle cx="16" cy="16" r="1.2" fill="#1a1a1a"/>`,
        create: (x, y) => createBox(x, y, 160, 64, 'Amazon VPC\nIsolated Cloud Network', 'vpc-box', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a',
          sw: 1.2
        })
      },
      {
        id: 'arch-route53',
        name: 'Route 53',
        group: 'Networking',
        preview: `<rect x="6" y="6" width="48" height="26" rx="4" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><rect x="10" y="10" width="12" height="12" rx="2" fill="#1a1a1a" fill-opacity="0.08"/><circle cx="16" cy="16" r="4.5" fill="none" stroke="#1a1a1a" stroke-width="1"/><polygon points="16,13 18,16 16,19 14,16" fill="#1a1a1a"/>`,
        create: (x, y) => createBox(x, y, 150, 60, 'Route 53\nGlobal DNS & Traffic', 'route53-box', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a',
          sw: 1.2
        })
      },
      {
        id: 'arch-cloudfront',
        name: 'CloudFront',
        group: 'Networking',
        preview: `<rect x="6" y="6" width="48" height="26" rx="4" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><rect x="10" y="10" width="12" height="12" rx="2" fill="#1a1a1a" fill-opacity="0.08"/><circle cx="16" cy="16" r="4.5" fill="none" stroke="#1a1a1a" stroke-width="1"/><ellipse cx="16" cy="16" rx="2" ry="4.5" fill="none" stroke="#1a1a1a" stroke-width="0.8"/>`,
        create: (x, y) => createBox(x, y, 160, 64, 'Amazon CloudFront\nGlobal Edge CDN', 'cloudfront-box', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a',
          sw: 1.2
        })
      },
      {
        id: 'arch-load-balancer',
        name: 'Application Load Balancer (ALB)',
        group: 'Networking',
        preview: `<rect x="6" y="6" width="48" height="26" rx="4" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><rect x="10" y="10" width="12" height="12" rx="2" fill="#1a1a1a" fill-opacity="0.08"/><circle cx="13" cy="16" r="1.5" fill="#1a1a1a"/><circle cx="19" cy="13" r="1.5" fill="#1a1a1a"/><circle cx="19" cy="19" r="1.5" fill="#1a1a1a"/><path d="M14,16 h2 q2,0 2,-3 h1 M16,16 q2,0 2,3 h1" fill="none" stroke="#1a1a1a" stroke-width="1"/>`,
        create: (x, y) => createBox(x, y, 160, 60, 'Application Load Balancer\nAWS ALB · SSL Offload', 'alb-box', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a',
          sw: 1.2
        })
      },
      {
        id: 'arch-gateway',
        name: 'API Gateway',
        group: 'Networking',
        preview: `<rect x="6" y="6" width="48" height="26" rx="4" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><rect x="10" y="10" width="12" height="12" rx="2" fill="#1a1a1a" fill-opacity="0.08"/><path d="M12,16 h8 M17,13 l3,3 -3,3" fill="none" stroke="#1a1a1a" stroke-width="1.2" stroke-linecap="round"/><line x1="12" y1="13" x2="12" y2="19" stroke="#1a1a1a" stroke-width="1.2"/>`,
        create: (x, y) => createBox(x, y, 160, 64, 'Amazon API Gateway\nREST / WebSocket Ingress', 'gateway-box', {
          fill: '#ffffff',
          stroke: '#1a1a1a',
          tc: '#1a1a1a',
          sw: 1.2
        })
      },
      {
        id: 'arch-nat',
        name: 'NAT Gateway',
        group: 'Networking',
        preview: `<rect x="6" y="6" width="48" height="26" rx="4" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><rect x="10" y="10" width="12" height="12" rx="2" fill="#1a1a1a" fill-opacity="0.08"/><circle cx="13" cy="16" r="2" fill="none" stroke="#1a1a1a"/><circle cx="19" cy="16" r="2" fill="none" stroke="#1a1a1a"/><path d="M14 15h4m-1-2l2 2-2 2" stroke="#1a1a1a" stroke-width="0.8"/>`,
        create: (x, y) => createBox(x, y, 160, 60, 'NAT Gateway\nOutbound IPv4 Subnet Egress', 'nat-box', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a',
          sw: 1.2
        })
      },
      {
        id: 'arch-vpc-endpoint',
        name: 'VPC Endpoint',
        group: 'Networking',
        preview: `<rect x="6" y="6" width="48" height="26" rx="4" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><rect x="10" y="10" width="12" height="12" rx="2" fill="#1a1a1a" fill-opacity="0.08"/><circle cx="16" cy="16" r="4.5" fill="none" stroke="#1a1a1a" stroke-width="1" stroke-dasharray="2 1"/><circle cx="16" cy="16" r="2" fill="#1a1a1a"/>`,
        create: (x, y) => createBox(x, y, 160, 60, 'VPC Endpoint\nAWS PrivateLink', 'vpc-endpoint-box', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a',
          sw: 1.2
        })
      },
      {
        id: 'arch-igw',
        name: 'Internet Gateway',
        group: 'Networking',
        preview: `<rect x="6" y="6" width="48" height="26" rx="4" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><rect x="10" y="10" width="12" height="12" rx="2" fill="#1a1a1a" fill-opacity="0.08"/><rect x="12" y="12" width="8" height="8" rx="1" fill="none" stroke="#1a1a1a" stroke-width="0.8"/><line x1="14" y1="12" x2="14" y2="20" stroke="#1a1a1a" stroke-width="0.8"/><line x1="18" y1="12" x2="18" y2="20" stroke="#1a1a1a" stroke-width="0.8"/>`,
        create: (x, y) => createBox(x, y, 160, 60, 'Internet Gateway\nVPC Ingress & Egress', 'igw-box', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a',
          sw: 1.2
        })
      },
      {
        id: 'arch-appsync',
        name: 'Amazon AppSync (GraphQL)',
        group: 'Networking',
        preview: `<rect x="6" y="6" width="48" height="26" rx="4" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><rect x="10" y="10" width="12" height="12" rx="2" fill="#1a1a1a" fill-opacity="0.08"/><polygon points="16,11 20,13.5 20,18.5 16,21 12,18.5 12,13.5" fill="none" stroke="#1a1a1a" stroke-width="1"/><circle cx="16" cy="16" r="1.5" fill="#1a1a1a"/>`,
        create: (x, y) => createBox(x, y, 160, 64, 'Amazon AppSync\nGraphQL API · Real-time', 'appsync-box', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a',
          sw: 1.2
        })
      },

      // 2. Compute
      {
        id: 'arch-ec2',
        name: 'EC2',
        group: 'Compute',
        preview: `<rect x="6" y="6" width="48" height="26" rx="4" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><rect x="10" y="10" width="12" height="12" rx="2" fill="#1a1a1a" fill-opacity="0.08"/><rect x="13" y="13" width="6" height="6" rx="1" fill="none" stroke="#1a1a1a" stroke-width="1"/><line x1="14" y1="11" x2="14" y2="13" stroke="#1a1a1a"/><line x1="18" y1="11" x2="18" y2="13" stroke="#1a1a1a"/><line x1="14" y1="19" x2="14" y2="21" stroke="#1a1a1a"/><line x1="18" y1="19" x2="18" y2="21" stroke="#1a1a1a"/>`,
        create: (x, y) => createBox(x, y, 160, 64, 'Amazon EC2\nLinux / Windows VM', 'ec2-box', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a',
          sw: 1.2
        })
      },
      {
        id: 'arch-lambda',
        name: 'Lambda',
        group: 'Compute',
        preview: `<rect x="6" y="6" width="48" height="26" rx="4" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><rect x="10" y="10" width="12" height="12" rx="2" fill="#1a1a1a" fill-opacity="0.08"/><text x="16" y="20" font-size="10" font-weight="700" fill="#1a1a1a" text-anchor="middle">λ</text>`,
        create: (x, y) => createBox(x, y, 160, 68, 'AWS Lambda\nServerless Function', 'lambda-box', {
          fill: '#ffffff',
          stroke: '#1a1a1a',
          tc: '#1a1a1a',
          sw: 1.2
        })
      },
      {
        id: 'arch-ecs',
        name: 'ECS',
        group: 'Compute',
        preview: `<rect x="6" y="6" width="48" height="26" rx="4" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><rect x="10" y="10" width="12" height="12" rx="2" fill="#1a1a1a" fill-opacity="0.08"/><polygon points="16,11 20,13 20,17 16,19 12,17 12,13" fill="none" stroke="#1a1a1a" stroke-width="1"/>`,
        create: (x, y) => createBox(x, y, 160, 68, 'Amazon ECS Task\nElastic Container Service', 'ecs-box', {
          fill: '#ffffff',
          stroke: '#1a1a1a',
          tc: '#1a1a1a',
          sw: 1.2
        })
      },
      {
        id: 'arch-eks',
        name: 'EKS',
        group: 'Compute',
        preview: `<rect x="6" y="6" width="48" height="26" rx="4" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><rect x="10" y="10" width="12" height="12" rx="2" fill="#1a1a1a" fill-opacity="0.08"/><circle cx="16" cy="16" r="4.5" fill="none" stroke="#1a1a1a" stroke-width="1"/><circle cx="16" cy="16" r="1.5" fill="#1a1a1a"/><line x1="16" y1="10" x2="16" y2="22" stroke="#1a1a1a" stroke-width="1"/><line x1="11" y1="13" x2="21" y2="19" stroke="#1a1a1a" stroke-width="1"/>`,
        create: (x, y) => createBox(x, y, 160, 68, 'Amazon EKS\nManaged Kubernetes', 'eks-box', {
          fill: '#ffffff',
          stroke: '#1a1a1a',
          tc: '#1a1a1a',
          sw: 1.2
        })
      },
      {
        id: 'arch-fargate',
        name: 'Fargate',
        group: 'Compute',
        preview: `<rect x="6" y="6" width="48" height="26" rx="4" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><rect x="10" y="10" width="12" height="12" rx="2" fill="#1a1a1a" fill-opacity="0.08"/><polygon points="16,11 20,13.5 20,18.5 16,21 12,18.5 12,13.5" fill="none" stroke="#1a1a1a" stroke-width="0.8" stroke-dasharray="2 1"/><path d="M17 12 l-2 4 h2 l-1 4 3 -5 h-2 z" fill="#1a1a1a"/>`,
        create: (x, y) => createBox(x, y, 160, 68, 'AWS Fargate\nServerless Container Compute', 'fargate-box', {
          fill: '#ffffff',
          stroke: '#1a1a1a',
          tc: '#1a1a1a',
          sw: 1.2
        })
      },

      // 3. Storage
      {
        id: 'arch-storage',
        name: 'S3',
        group: 'Storage',
        preview: `<rect x="6" y="6" width="48" height="26" rx="4" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><rect x="10" y="10" width="12" height="12" rx="2" fill="#1a1a1a" fill-opacity="0.08"/><path d="M13 13 h6 l-1 6 h-4 z" fill="none" stroke="#1a1a1a" stroke-width="1"/><ellipse cx="16" cy="13" rx="3" ry="1" fill="none" stroke="#1a1a1a" stroke-width="0.8"/>`,
        create: (x, y) => createBox(x, y, 150, 65, 'Amazon S3\nSimple Storage Service', 's3-box', {
          fill: '#ffffff',
          stroke: '#1a1a1a',
          tc: '#1a1a1a',
          sw: 1.2
        })
      },
      {
        id: 'arch-ebs',
        name: 'EBS',
        group: 'Storage',
        preview: `<rect x="6" y="6" width="48" height="26" rx="4" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><rect x="10" y="10" width="12" height="12" rx="2" fill="#1a1a1a" fill-opacity="0.08"/><rect x="12" y="12" width="8" height="2.5" rx="0.5" fill="none" stroke="#1a1a1a" stroke-width="0.8"/><rect x="12" y="15" width="8" height="2.5" rx="0.5" fill="none" stroke="#1a1a1a" stroke-width="0.8"/><rect x="12" y="18" width="8" height="2.5" rx="0.5" fill="none" stroke="#1a1a1a" stroke-width="0.8"/>`,
        create: (x, y) => createBox(x, y, 150, 65, 'Amazon EBS\nElastic Block Store Volume', 'ebs-box', {
          fill: '#ffffff',
          stroke: '#1a1a1a',
          tc: '#1a1a1a',
          sw: 1.2
        })
      },
      {
        id: 'arch-efs',
        name: 'EFS',
        group: 'Storage',
        preview: `<rect x="6" y="6" width="48" height="26" rx="4" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><rect x="10" y="10" width="12" height="12" rx="2" fill="#1a1a1a" fill-opacity="0.08"/><path d="M12 12 h3 l1.5 1.5 h4.5 a1 1 0 0 1 1 1 v5 a1 1 0 0 1 -1 1 h-9 a1 1 0 0 1 -1 -1 z" fill="none" stroke="#1a1a1a" stroke-width="0.9"/>`,
        create: (x, y) => createBox(x, y, 150, 65, 'Amazon EFS\nElastic File System (NFS)', 'efs-box', {
          fill: '#ffffff',
          stroke: '#1a1a1a',
          tc: '#1a1a1a',
          sw: 1.2
        })
      },

      // 4. Databases
      {
        id: 'arch-rds',
        name: 'RDS',
        group: 'Databases',
        preview: `<rect x="6" y="6" width="48" height="26" rx="4" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><rect x="10" y="10" width="12" height="12" rx="2" fill="#1a1a1a" fill-opacity="0.08"/><path d="M12 13a3 1.5 0 0 1 6 0v5a3 1.5 0 0 1 -6 0z" fill="none" stroke="#1a1a1a" stroke-width="1"/><path d="M17 15a2 1 0 0 1 4 0v4a2 1 0 0 1 -4 0z" fill="none" stroke="#1a1a1a" stroke-width="0.8"/>`,
        create: (x, y) => createBox(x, y, 160, 70, 'Amazon RDS\nPostgreSQL / MySQL Multi-AZ', 'rds-box', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a',
          sw: 1.2
        })
      },
      {
        id: 'arch-aurora',
        name: 'Aurora',
        group: 'Databases',
        preview: `<rect x="6" y="6" width="48" height="26" rx="4" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><rect x="10" y="10" width="12" height="12" rx="2" fill="#1a1a1a" fill-opacity="0.08"/><path d="M12 13a3 1.5 0 0 1 6 0v5a3 1.5 0 0 1 -6 0z" fill="none" stroke="#1a1a1a" stroke-width="0.9"/><path d="M19 12 l-2 4 h2 l-1.5 4 3.5 -5 h-2 z" fill="#1a1a1a"/>`,
        create: (x, y) => createBox(x, y, 160, 70, 'Amazon Aurora\nServerless Distributed DB', 'aurora-box', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a',
          sw: 1.2
        })
      },
      {
        id: 'arch-dynamodb',
        name: 'DynamoDB',
        group: 'Databases',
        preview: `<rect x="6" y="6" width="48" height="26" rx="4" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><rect x="10" y="10" width="12" height="12" rx="2" fill="#1a1a1a" fill-opacity="0.08"/><rect x="12" y="12" width="8" height="2" rx="0.5" fill="#1a1a1a"/><rect x="12" y="15" width="8" height="2" rx="0.5" fill="#1a1a1a"/><rect x="12" y="18" width="8" height="2" rx="0.5" fill="#1a1a1a"/>`,
        create: (x, y) => createBox(x, y, 160, 70, 'Amazon DynamoDB\nNoSQL Key-Value Store', 'dynamo-box', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a',
          sw: 1.2
        })
      },
      {
        id: 'arch-cache',
        name: 'ElastiCache',
        group: 'Databases',
        preview: `<rect x="6" y="6" width="48" height="26" rx="4" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><rect x="10" y="10" width="12" height="12" rx="2" fill="#1a1a1a" fill-opacity="0.08"/><path d="M17,11 l-3,5 h3 l-1.5,5 5,-6 h-3.5 z" fill="#1a1a1a"/>`,
        create: (x, y) => createBox(x, y, 150, 70, 'Amazon ElastiCache\nRedis / Memcached In-Memory', 'elasticache-box', {
          fill: '#ffffff',
          stroke: '#1a1a1a',
          tc: '#1a1a1a',
          sw: 1.2
        })
      },
      {
        id: 'arch-opensearch',
        name: 'OpenSearch Service',
        group: 'Databases',
        preview: `<rect x="6" y="6" width="48" height="26" rx="4" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><rect x="10" y="10" width="12" height="12" rx="2" fill="#1a1a1a" fill-opacity="0.08"/><circle cx="15" cy="15" r="3.5" fill="none" stroke="#1a1a1a" stroke-width="1"/><line x1="18" y1="18" x2="21" y2="21" stroke="#1a1a1a" stroke-width="1.2"/>`,
        create: (x, y) => createBox(x, y, 160, 68, 'Amazon OpenSearch\nSearch & Vector Analytics', 'opensearch-box', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a',
          sw: 1.2
        })
      },
      {
        id: 'arch-database',
        name: 'Database (Generic Cylinder)',
        group: 'Databases',
        preview: `<path d="M12 12a18 5 0 0 1 36 0v16a18 5 0 0 1 -36 0z" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><path d="M12 12a18 5 0 0 0 36 0" fill="none" stroke="#1a1a1a" stroke-width="1.2"/>`,
        create: (x, y) => createBox(x, y, 160, 75, 'Database\nGeneric Database', 'cyl', {
          fill: '#ffffff',
          stroke: '#1a1a1a',
          tc: '#1a1a1a',
          sw: 1.2
        })
      },
      {
        id: 'arch-redshift',
        name: 'Amazon Redshift',
        group: 'Databases',
        preview: `<rect x="6" y="6" width="48" height="26" rx="4" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><rect x="10" y="10" width="12" height="12" rx="2" fill="#1a1a1a" fill-opacity="0.08"/><rect x="12" y="12" width="3.5" height="3" rx="0.5" fill="#1a1a1a"/><rect x="17" y="12" width="3.5" height="3" rx="0.5" fill="#1a1a1a"/><rect x="12" y="17" width="3.5" height="3" rx="0.5" fill="#1a1a1a"/><rect x="17" y="17" width="3.5" height="3" rx="0.5" fill="#1a1a1a"/>`,
        create: (x, y) => createBox(x, y, 160, 68, 'Amazon Redshift\nServerless Data Warehouse', 'warehouse-box', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a',
          sw: 1.2
        })
      },
      {
        id: 'arch-glue',
        name: 'AWS Glue (ETL)',
        group: 'Databases',
        preview: `<rect x="6" y="6" width="48" height="26" rx="4" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><rect x="10" y="10" width="12" height="12" rx="2" fill="#1a1a1a" fill-opacity="0.08"/><polygon points="12,12 20,12 18,17 18,20 15,19 15,17" fill="none" stroke="#1a1a1a" stroke-width="1"/>`,
        create: (x, y) => createBox(x, y, 160, 64, 'AWS Glue ETL\nData Catalog & Pipeline', 'etl-box', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a',
          sw: 1.2
        })
      },

      // 5. Security
      {
        id: 'arch-iam',
        name: 'IAM',
        group: 'Security',
        preview: `<rect x="6" y="6" width="48" height="26" rx="4" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><rect x="10" y="10" width="12" height="12" rx="2" fill="#1a1a1a" fill-opacity="0.08"/><circle cx="16" cy="14" r="2.5" fill="none" stroke="#1a1a1a" stroke-width="0.9"/><path d="M13 20 c0 -2 1.5 -3 3 -3 s3 1 3 3" fill="none" stroke="#1a1a1a" stroke-width="0.9"/><circle cx="19" cy="18" r="1" fill="#1a1a1a"/>`,
        create: (x, y) => createBox(x, y, 160, 64, 'AWS IAM\nIdentity & Access Management', 'iam-box', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a',
          sw: 1.2
        })
      },
      {
        id: 'arch-kms',
        name: 'KMS',
        group: 'Security',
        preview: `<rect x="6" y="6" width="48" height="26" rx="4" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><rect x="10" y="10" width="12" height="12" rx="2" fill="#1a1a1a" fill-opacity="0.08"/><rect x="13" y="14" width="7" height="6" rx="1" fill="none" stroke="#1a1a1a" stroke-width="1"/><path d="M14.5 14v-2.5a2 2 0 0 1 4 0v2.5" fill="none" stroke="#1a1a1a" stroke-width="1"/>`,
        create: (x, y) => createBox(x, y, 160, 64, 'AWS KMS\nKey Management Service', 'kms-box', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a',
          sw: 1.2
        })
      },
      {
        id: 'arch-secrets',
        name: 'Secrets Manager',
        group: 'Security',
        preview: `<rect x="6" y="6" width="48" height="26" rx="4" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><rect x="10" y="10" width="12" height="12" rx="2" fill="#1a1a1a" fill-opacity="0.08"/><circle cx="16" cy="16" r="4.5" fill="none" stroke="#1a1a1a" stroke-width="1"/><circle cx="16" cy="16" r="1.5" fill="none" stroke="#1a1a1a" stroke-width="0.8"/><line x1="16" y1="11.5" x2="16" y2="13" stroke="#1a1a1a" stroke-width="0.9"/><line x1="16" y1="19" x2="16" y2="20.5" stroke="#1a1a1a" stroke-width="0.9"/>`,
        create: (x, y) => createBox(x, y, 160, 64, 'AWS Secrets Manager\nRotated Credentials & Keys', 'secrets-box', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a',
          sw: 1.2
        })
      },
      {
        id: 'arch-waf',
        name: 'WAF',
        group: 'Security',
        preview: `<rect x="6" y="6" width="48" height="26" rx="4" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><rect x="10" y="10" width="12" height="12" rx="2" fill="#1a1a1a" fill-opacity="0.08"/><path d="M13 13 h6 l1.5 2 v3 c0 3 -3.5 5 -4.5 5 c-1 0 -4.5 -2 -4.5 -5 v-3 z" fill="none" stroke="#1a1a1a" stroke-width="1"/>`,
        create: (x, y) => createBox(x, y, 150, 64, 'AWS WAF\nWeb Application Firewall', 'waf-box', {
          fill: '#ffffff',
          stroke: '#1a1a1a',
          tc: '#1a1a1a',
          sw: 1.2
        })
      },
      {
        id: 'arch-shield',
        name: 'Shield',
        group: 'Security',
        preview: `<rect x="6" y="6" width="48" height="26" rx="4" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><rect x="10" y="10" width="12" height="12" rx="2" fill="#1a1a1a" fill-opacity="0.08"/><path d="M13 12 h6 l1.5 2.5 c0 4 -3.5 6.5 -4.5 7.5 c-1 -1 -4.5 -3.5 -4.5 -7.5 z" fill="none" stroke="#1a1a1a" stroke-width="1"/><path d="M16 13 l-1 3 h1.5 l-1 3 2.5 -3.5 h-1.5 z" fill="#1a1a1a"/>`,
        create: (x, y) => createBox(x, y, 150, 64, 'AWS Shield\nDDoS Protection Service', 'shield-box', {
          fill: '#ffffff',
          stroke: '#1a1a1a',
          tc: '#1a1a1a',
          sw: 1.2
        })
      },
      {
        id: 'arch-cognito',
        name: 'Cognito',
        group: 'Security',
        preview: `<rect x="6" y="6" width="48" height="26" rx="4" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><rect x="10" y="10" width="12" height="12" rx="2" fill="#1a1a1a" fill-opacity="0.08"/><circle cx="15" cy="14" r="2" fill="none" stroke="#1a1a1a" stroke-width="0.8"/><circle cx="19" cy="14" r="1.8" fill="none" stroke="#1a1a1a" stroke-width="0.8"/><path d="M12 20 c0 -1.5 1.5 -2.5 3 -2.5 s3 1 3 2.5" fill="none" stroke="#1a1a1a" stroke-width="0.8"/>`,
        create: (x, y) => createBox(x, y, 160, 64, 'Amazon Cognito\nUser Pools & Identity Pools', 'cognito-box', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a',
          sw: 1.2
        })
      },
      {
        id: 'arch-acm',
        name: 'AWS Certificate Manager (ACM)',
        group: 'Security',
        preview: `<rect x="6" y="6" width="48" height="26" rx="4" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><rect x="10" y="10" width="12" height="12" rx="2" fill="#1a1a1a" fill-opacity="0.08"/><rect x="12" y="12" width="8" height="6.5" rx="1" fill="none" stroke="#1a1a1a" stroke-width="0.8"/><circle cx="16" cy="19" r="1.5" fill="none" stroke="#1a1a1a" stroke-width="0.8"/>`,
        create: (x, y) => createBox(x, y, 160, 64, 'AWS Certificate Manager\nSSL/TLS Certificates (ACM)', 'acm-box', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a',
          sw: 1.2
        })
      },

      // 6. Messaging / Integration
      {
        id: 'arch-sqs',
        name: 'SQS',
        group: 'Messaging / Integration',
        preview: `<rect x="6" y="6" width="48" height="26" rx="4" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><rect x="10" y="10" width="12" height="12" rx="2" fill="#1a1a1a" fill-opacity="0.08"/><rect x="12" y="13" width="2" height="6" rx="0.5" fill="none" stroke="#1a1a1a" stroke-width="0.8"/><rect x="15" y="13" width="2" height="6" rx="0.5" fill="none" stroke="#1a1a1a" stroke-width="0.8"/><rect x="18" y="13" width="2" height="6" rx="0.5" fill="none" stroke="#1a1a1a" stroke-width="0.8"/>`,
        create: (x, y) => createBox(x, y, 160, 60, 'Amazon SQS\nStandard / FIFO Queue', 'sqs-box', {
          fill: '#ffffff',
          stroke: '#1a1a1a',
          tc: '#1a1a1a',
          sw: 1.2
        })
      },
      {
        id: 'arch-sns',
        name: 'SNS',
        group: 'Messaging / Integration',
        preview: `<rect x="6" y="6" width="48" height="26" rx="4" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><rect x="10" y="10" width="12" height="12" rx="2" fill="#1a1a1a" fill-opacity="0.08"/><polygon points="13,14 17,12 17,20 13,18" fill="#1a1a1a"/><path d="M18 14a2.5 2.5 0 0 1 0 4m2-5a4.5 4.5 0 0 1 0 6" fill="none" stroke="#1a1a1a" stroke-width="0.8"/>`,
        create: (x, y) => createBox(x, y, 160, 60, 'Amazon SNS\nPub/Sub Topic Fan-out', 'sns-box', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a',
          sw: 1.2
        })
      },
      {
        id: 'arch-eventbridge',
        name: 'EventBridge',
        group: 'Messaging / Integration',
        preview: `<rect x="6" y="6" width="48" height="26" rx="4" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><rect x="10" y="10" width="12" height="12" rx="2" fill="#1a1a1a" fill-opacity="0.08"/><circle cx="14" cy="16" r="2" fill="#1a1a1a"/><path d="M17 13 a4 4 0 0 1 0 6 M19 11 a7 7 0 0 1 0 10" fill="none" stroke="#1a1a1a" stroke-width="1"/>`,
        create: (x, y) => createBox(x, y, 160, 60, 'Amazon EventBridge\nEvent-Driven Architecture', 'eventbridge-box', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a',
          sw: 1.2
        })
      },
      {
        id: 'arch-step-functions',
        name: 'Step Functions',
        group: 'Messaging / Integration',
        preview: `<rect x="6" y="6" width="48" height="26" rx="4" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><rect x="10" y="10" width="12" height="12" rx="2" fill="#1a1a1a" fill-opacity="0.08"/><circle cx="13" cy="13" r="1.5" fill="#1a1a1a"/><circle cx="19" cy="13" r="1.5" fill="#1a1a1a"/><circle cx="16" cy="19" r="1.5" fill="#1a1a1a"/><path d="M13,14 v2 h3 v2 M19,14 v2 h-3" fill="none" stroke="#1a1a1a" stroke-width="1"/>`,
        create: (x, y) => createBox(x, y, 170, 70, 'AWS Step Functions\nServerless State Machine', 'stepfunc-box', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a',
          sw: 1.2
        })
      },
      {
        id: 'arch-amazonmq',
        name: 'Amazon MQ',
        group: 'Messaging / Integration',
        preview: `<rect x="6" y="6" width="48" height="26" rx="4" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><rect x="10" y="10" width="12" height="12" rx="2" fill="#1a1a1a" fill-opacity="0.08"/><circle cx="13" cy="14" r="1.5" fill="#1a1a1a"/><circle cx="13" cy="18" r="1.5" fill="#1a1a1a"/><circle cx="19" cy="16" r="1.8" fill="none" stroke="#1a1a1a" stroke-width="0.9"/>`,
        create: (x, y) => createBox(x, y, 160, 60, 'Amazon MQ\nActiveMQ / RabbitMQ Broker', 'amazonmq-box', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a',
          sw: 1.2
        })
      },
      {
        id: 'arch-kinesis',
        name: 'Amazon Kinesis',
        group: 'Messaging / Integration',
        preview: `<rect x="6" y="6" width="48" height="26" rx="4" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><rect x="10" y="10" width="12" height="12" rx="2" fill="#1a1a1a" fill-opacity="0.08"/><path d="M12 13h5l2.5 2-2.5 2h-5l2.5-2z" fill="none" stroke="#1a1a1a" stroke-width="0.9"/><path d="M12 17h5l2.5 2-2.5 2h-5l2.5-2z" fill="none" stroke="#1a1a1a" stroke-width="0.9"/>`,
        create: (x, y) => createBox(x, y, 160, 64, 'Amazon Kinesis\nStreaming Real-Time Data', 'stream-box', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a',
          sw: 1.2
        })
      },

      // 7. Monitoring
      {
        id: 'arch-cloudwatch',
        name: 'CloudWatch',
        group: 'Monitoring',
        preview: `<rect x="6" y="6" width="48" height="26" rx="4" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><rect x="10" y="10" width="12" height="12" rx="2" fill="#1a1a1a" fill-opacity="0.08"/><path d="M12 17 h2 l1.5 -4 l2 7 l2 -5 l1.5 2 h2" fill="none" stroke="#1a1a1a" stroke-width="1"/>`,
        create: (x, y) => createBox(x, y, 160, 64, 'Amazon CloudWatch\nMetrics, Logs & Alarms', 'cloudwatch-box', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a',
          sw: 1.2
        })
      },
      {
        id: 'arch-cloudtrail',
        name: 'CloudTrail',
        group: 'Monitoring',
        preview: `<rect x="6" y="6" width="48" height="26" rx="4" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><rect x="10" y="10" width="12" height="12" rx="2" fill="#1a1a1a" fill-opacity="0.08"/><ellipse cx="15" cy="15" rx="1.5" ry="2.5" fill="#1a1a1a"/><ellipse cx="18" cy="17" rx="1.5" ry="2.5" fill="#1a1a1a"/>`,
        create: (x, y) => createBox(x, y, 160, 64, 'AWS CloudTrail\nGovernance & Audit Logging', 'cloudtrail-box', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a',
          sw: 1.2
        })
      },
      {
        id: 'arch-xray',
        name: 'AWS X-Ray',
        group: 'Monitoring',
        preview: `<rect x="6" y="6" width="48" height="26" rx="4" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><rect x="10" y="10" width="12" height="12" rx="2" fill="#1a1a1a" fill-opacity="0.08"/><circle cx="13" cy="16" r="1.5" fill="#1a1a1a"/><circle cx="16" cy="13" r="1.5" fill="#1a1a1a"/><circle cx="16" cy="19" r="1.5" fill="#1a1a1a"/><circle cx="19" cy="16" r="1.5" fill="#1a1a1a"/><line x1="13" y1="16" x2="16" y2="13" stroke="#1a1a1a" stroke-width="0.8"/><line x1="13" y1="16" x2="16" y2="19" stroke="#1a1a1a" stroke-width="0.8"/><line x1="16" y1="13" x2="19" y2="16" stroke="#1a1a1a" stroke-width="0.8"/><line x1="16" y1="19" x2="19" y2="16" stroke="#1a1a1a" stroke-width="0.8"/>`,
        create: (x, y) => createBox(x, y, 160, 64, 'AWS X-Ray\nDistributed Tracing & Service Map', 'xray-box', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a',
          sw: 1.2
        })
      },

      // 8. GenAI & Intelligence
      {
        id: 'arch-bedrock-agent',
        name: 'Bedrock AgentCore',
        group: 'GenAI & Intelligence',
        preview: `<rect x="6" y="6" width="48" height="26" rx="4" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><rect x="10" y="10" width="12" height="12" rx="2" fill="#1a1a1a" fill-opacity="0.08"/><circle cx="13" cy="13" r="1.5" fill="#1a1a1a"/><circle cx="19" cy="13" r="1.5" fill="#1a1a1a"/><circle cx="16" cy="18" r="1.8" fill="#1a1a1a"/><line x1="13" y1="13" x2="16" y2="18" stroke="#1a1a1a" stroke-width="0.8"/><line x1="19" y1="13" x2="16" y2="18" stroke="#1a1a1a" stroke-width="0.8"/>`,
        create: (x, y) => createBox(x, y, 180, 72, 'Bedrock AgentCore\nOrchestration & Action Groups', 'agentcore-box', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a',
          sw: 1.2
        })
      },
      {
        id: 'arch-bedrock',
        name: 'Amazon Bedrock (LLM)',
        group: 'GenAI & Intelligence',
        preview: `<rect x="6" y="6" width="48" height="26" rx="4" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><rect x="10" y="10" width="12" height="12" rx="2" fill="#1a1a1a" fill-opacity="0.08"/><path d="M16,11 Q16,15 20,15 Q16,15 16,19 Q16,15 12,15 Q16,15 16,11" fill="#1a1a1a"/>`,
        create: (x, y) => createBox(x, y, 170, 68, 'Amazon Bedrock\nClaude 3.5 Sonnet LLM', 'ai-box', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a',
          sw: 1.2
        })
      },
      {
        id: 'arch-sagemaker',
        name: 'Amazon SageMaker (ML)',
        group: 'GenAI & Intelligence',
        preview: `<rect x="6" y="6" width="48" height="26" rx="4" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><rect x="10" y="10" width="12" height="12" rx="2" fill="#1a1a1a" fill-opacity="0.08"/><circle cx="16" cy="16" r="4.5" fill="none" stroke="#1a1a1a" stroke-width="1"/><polygon points="16,12 19,16 16,20 13,16" fill="#1a1a1a" fill-opacity="0.2" stroke="#1a1a1a" stroke-width="0.8"/>`,
        create: (x, y) => createBox(x, y, 170, 68, 'Amazon SageMaker\nModel Training & Endpoint', 'sagemaker-box', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a',
          sw: 1.2
        })
      },

      // 9. Clients & DevOps
      {
        id: 'arch-client',
        name: 'Web / Mobile Client',
        group: 'Clients & DevOps',
        preview: `<rect x="10" y="8" width="40" height="22" rx="2" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><path d="M22 30h16 M30 30v-4" stroke="#1a1a1a" stroke-width="1.2"/>`,
        create: (x, y) => createBox(x, y, 140, 64, 'Web Client\nReact / Next.js SPA', 'client', {
          fill: '#ffffff',
          stroke: '#1a1a1a',
          tc: '#1a1a1a',
          sw: 1.2
        })
      },
      {
        id: 'arch-cicd',
        name: 'CI/CD Pipeline',
        group: 'Clients & DevOps',
        preview: `<rect x="6" y="6" width="48" height="26" rx="4" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><rect x="10" y="10" width="12" height="12" rx="2" fill="#1a1a1a" fill-opacity="0.08"/><circle cx="14" cy="16" r="2.5" fill="none" stroke="#1a1a1a" stroke-width="1"/><circle cx="19" cy="16" r="2.5" fill="none" stroke="#1a1a1a" stroke-width="1"/>`,
        create: (x, y) => createBox(x, y, 160, 64, 'CI/CD Pipeline\nCodePipeline / GitHub Actions', 'cicd-box', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a',
          sw: 1.2
        })
      },
      {
        id: 'arch-ssm',
        name: 'AWS Systems Manager',
        group: 'Clients & DevOps',
        preview: `<rect x="6" y="6" width="48" height="26" rx="4" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><rect x="10" y="10" width="12" height="12" rx="2" fill="#1a1a1a" fill-opacity="0.08"/><line x1="12" y1="14" x2="20" y2="14" stroke="#1a1a1a"/><line x1="12" y1="18" x2="20" y2="18" stroke="#1a1a1a"/><circle cx="14" cy="14" r="1.5" fill="#1a1a1a"/><circle cx="18" cy="18" r="1.5" fill="#1a1a1a"/>`,
        create: (x, y) => createBox(x, y, 160, 64, 'Systems Manager\nParameter Store & Config', 'ssm-box', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a',
          sw: 1.2
        })
      },
      {
        id: 'arch-external',
        name: 'External 3rd-Party API',
        group: 'Clients & DevOps',
        preview: `<rect x="6" y="6" width="48" height="26" rx="4" fill="#ffffff" stroke="#5a5a5a" stroke-width="1.2" stroke-dasharray="4 2"/><rect x="10" y="10" width="12" height="12" rx="2" fill="#5a5a5a" fill-opacity="0.08"/><path d="M14 17 a2.5 2.5 0 0 1 4 -2 a2 2 0 0 1 3 2 z" fill="none" stroke="#5a5a5a" stroke-width="0.8"/>`,
        create: (x, y) => createBox(x, y, 160, 64, 'External SaaS API\nStripe / GitHub API', 'external-box', {
          dash: '4 3',
          stroke: '#5a5a5a',
          fill: '#ffffff',
          tc: '#5a5a5a',
          sw: 1.0
        })
      },

      // 10. Standard & Basic Shapes (for general purposes)
      {
        id: 'arch-rect',
        name: 'Rectangle (Generic)',
        group: 'Basic Shapes',
        preview: `<rect x="6" y="8" width="48" height="22" rx="3" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><text x="14" y="22" font-size="7" fill="#1a1a1a">Box</text>`,
        create: (x, y) => createBox(x, y, 160, 64, 'Component\nCustom Node', 'rect', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a'
        })
      },
      {
        id: 'arch-round',
        name: 'Rounded Box',
        group: 'Basic Shapes',
        preview: `<rect x="6" y="8" width="48" height="22" rx="11" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><text x="15" y="22" font-size="7" fill="#1a1a1a">Round</text>`,
        create: (x, y) => createBox(x, y, 150, 60, 'Process Step\nRounded Node', 'round', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a'
        })
      },
      {
        id: 'arch-diamond',
        name: 'Decision / Diamond',
        group: 'Basic Shapes',
        preview: `<polygon points="30,8 52,19 30,30 8,19" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/>`,
        create: (x, y) => createBox(x, y, 160, 85, 'Condition?\nEvaluate state', 'diamond', {
          stroke: '#1a1a1a',
          fill: '#ffffff',
          tc: '#1a1a1a'
        })
      },
      {
        id: 'arch-vpc',
        name: 'VPC / Subnet Zone',
        group: 'Basic Shapes',
        preview: `<rect x="6" y="6" width="48" height="26" rx="4" fill="rgba(26,26,26,0.02)" stroke="#5a5a5a" stroke-width="1" stroke-dasharray="4 2"/><text x="10" y="14" font-size="7" font-weight="600" fill="#5a5a5a">VPC</text>`,
        create: (x, y) => createZone(x, y, 460, 280, 'VPC · Private Subnet (10.0.0.0/16)', {
          fill: 'rgba(26, 26, 26, 0.02)',
          stroke: 'rgba(26, 26, 26, 0.12)',
          tc: 'rgba(26, 26, 26, 0.55)'
        })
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
        preview: `<rect x="8" y="9" width="44" height="20" rx="10" fill="#ffffff" stroke="#10b981" stroke-width="1.5"/>`,
        create: (x, y) => createBox(x, y, 140, 50, 'Start', 'round', {
          stroke: '#10b981',
          fill: 'rgba(16, 185, 129, 0.08)'
        })
      },
      {
        id: 'flow-process',
        name: 'Process Step',
        group: 'Flow Elements',
        preview: `<rect x="8" y="9" width="44" height="20" rx="3" fill="#ffffff" stroke="#2563eb" stroke-width="1.5"/>`,
        create: (x, y) => createBox(x, y, 160, 60, 'Process Step\nExecute operation', 'rect', {
          stroke: '#2563eb',
          fill: '#ffffff'
        })
      },
      {
        id: 'flow-decision',
        name: 'Decision',
        group: 'Flow Elements',
        preview: `<polygon points="30,8 52,19 30,30 8,19" fill="#ffffff" stroke="#f59e0b" stroke-width="1.5"/>`,
        create: (x, y) => createBox(x, y, 170, 95, 'Is Valid?\nCheck condition', 'diamond', {
          stroke: '#f59e0b',
          fill: 'rgba(245, 158, 11, 0.08)'
        })
      },
      {
        id: 'flow-io',
        name: 'Input / Output (Data)',
        group: 'Flow Elements',
        preview: `<polygon points="14,9 52,9 46,29 8,29" fill="#ffffff" stroke="#8b5cf6" stroke-width="1.5"/>`,
        create: (x, y) => createBox(x, y, 160, 60, 'User Input\nRead data payload', 'parallelogram', {
          stroke: '#8b5cf6',
          fill: 'rgba(139, 92, 246, 0.08)'
        })
      },
      {
        id: 'flow-subroutine',
        name: 'Predefined Process',
        group: 'Specialized Steps',
        preview: `<rect x="8" y="9" width="44" height="20" rx="2" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/><line x1="14" y1="9" x2="14" y2="29" stroke="#1e293b"/><line x1="46" y1="9" x2="46" y2="29" stroke="#1e293b"/>`,
        create: (x, y) => createBox(x, y, 170, 60, 'Subroutine\nCall external module', 'subroutine', {
          stroke: '#1e293b',
          fill: '#ffffff'
        })
      },
      {
        id: 'flow-document',
        name: 'Document / Report',
        group: 'Specialized Steps',
        preview: `<path d="M10 9h40v14c-10-4-20 4-40 0z" fill="#ffffff" stroke="#0284c7" stroke-width="1.5"/>`,
        create: (x, y) => createBox(x, y, 150, 70, 'Generate Report\nPDF / Invoice', 'document', {
          stroke: '#0284c7',
          fill: 'rgba(2, 132, 199, 0.06)'
        })
      },
      {
        id: 'flow-database',
        name: 'Database Storage',
        group: 'Specialized Steps',
        preview: `<path d="M14 11a16 4 0 0 1 32 0v16a16 4 0 0 1 -32 0z" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/><path d="M14 11a16 4 0 0 0 32 0" fill="none" stroke="#1e293b"/>`,
        create: (x, y) => createBox(x, y, 140, 70, 'Save to DB\nPersist record', 'cyl', {
          stroke: '#1e293b',
          fill: 'rgba(30, 41, 59, 0.05)'
        })
      },
      {
        id: 'flow-connector',
        name: 'On-Page Connector',
        group: 'Connectors',
        preview: `<circle cx="30" cy="19" r="10" fill="#ffffff" stroke="#64748b" stroke-width="1.5"/><text x="30" y="22" font-size="8" font-weight="600" text-anchor="middle" fill="#64748b">A</text>`,
        create: (x, y) => createBox(x, y, 48, 48, 'A', 'ellipse', {
          stroke: '#64748b',
          fill: '#ffffff',
          fs: 14
        })
      },
      {
        id: 'flow-manual',
        name: 'Manual Operation',
        group: 'Specialized Steps',
        preview: `<polygon points="12,9 48,9 42,29 18,29" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/>`,
        create: (x, y) => createBox(x, y, 160, 60, 'Manual Input\nKeyboard / Scan', 'trapezoid', {
          stroke: '#1e293b',
          fill: '#ffffff'
        })
      },
      {
        id: 'flow-multidoc',
        name: 'Multi-Document',
        group: 'Specialized Steps',
        preview: `<path d="M14 7h36v12c-9-3-18 3-36 0z" fill="none" stroke="#0284c7" stroke-width="1" opacity="0.6"/><path d="M10 11h36v12c-9-3-18 3-36 0z" fill="#ffffff" stroke="#0284c7" stroke-width="1.5"/>`,
        create: (x, y) => createBox(x, y, 160, 72, 'Multi-Document\nBatch Invoices', 'multi-document', {
          stroke: '#0284c7',
          fill: 'rgba(2, 132, 199, 0.06)'
        })
      },
      {
        id: 'flow-delay',
        name: 'Delay / Wait',
        group: 'Specialized Steps',
        preview: `<path d="M12 9h24a10 10 0 0 1 0 20h-24z" fill="#ffffff" stroke="#f59e0b" stroke-width="1.5"/>`,
        create: (x, y) => createBox(x, y, 140, 54, 'Delay\nWait for Response', 'delay', {
          stroke: '#f59e0b',
          fill: 'rgba(245, 158, 11, 0.08)'
        })
      },
      {
        id: 'flow-prep',
        name: 'Preparation / Setup',
        group: 'Specialized Steps',
        preview: `<polygon points="14,10 46,10 52,19 46,28 14,28 8,19" fill="#ffffff" stroke="#0284c7" stroke-width="1.5"/>`,
        create: (x, y) => createBox(x, y, 150, 56, 'Initialize Config\nSet variables & state', 'prep', {
          stroke: '#0284c7',
          fill: 'rgba(2, 132, 199, 0.06)'
        })
      },
      {
        id: 'flow-collate',
        name: 'Collate / Merge',
        group: 'Specialized Steps',
        preview: `<polygon points="12,10 48,10 12,28 48,28" fill="#ffffff" stroke="#7c3aed" stroke-width="1.5"/>`,
        create: (x, y) => createBox(x, y, 140, 56, 'Collate Data\nMerge payload streams', 'collate', {
          stroke: '#7c3aed',
          fill: 'rgba(124, 58, 237, 0.06)'
        })
      },
      {
        id: 'flow-input',
        name: 'Manual Data Input',
        group: 'Specialized Steps',
        preview: `<polygon points="12,12 48,8 48,28 12,28" fill="#ffffff" stroke="#059669" stroke-width="1.5"/>`,
        create: (x, y) => createBox(x, y, 160, 56, 'Manual Input\nKeyboard / Scan Entry', 'trapezoid', {
          stroke: '#059669',
          fill: 'rgba(5, 150, 105, 0.06)'
        })
      },
      {
        id: 'flow-merge',
        name: 'Merge Junction',
        group: 'Connectors',
        preview: `<circle cx="30" cy="19" r="10" fill="#ffffff" stroke="#2563eb" stroke-width="1.5"/><path d="M26 15l4 4-4 4m4-4h-8" stroke="#2563eb" stroke-width="1.2"/>`,
        create: (x, y) => createBox(x, y, 44, 44, '▼', 'ellipse', {
          stroke: '#2563eb',
          fill: 'rgba(37, 99, 235, 0.08)',
          fs: 14
        })
      },
      {
        id: 'flow-or',
        name: 'Logical OR Node',
        group: 'Connectors',
        preview: `<circle cx="30" cy="19" r="10" fill="#ffffff" stroke="#f59e0b" stroke-width="1.5"/><path d="M30 13v12M24 19h12" stroke="#f59e0b" stroke-width="1.5"/>`,
        create: (x, y) => createBox(x, y, 44, 44, '+', 'ellipse', {
          stroke: '#f59e0b',
          fill: 'rgba(245, 158, 11, 0.08)',
          fs: 16
        })
      },
      {
        id: 'flow-display',
        name: 'Display / Screen',
        group: 'Specialized Steps',
        preview: `<path d="M12 11h36c6 4 6 12 0 16h-36l6-8z" fill="#ffffff" stroke="#64748b" stroke-width="1.5"/>`,
        create: (x, y) => createBox(x, y, 160, 60, 'Display Alert\nShow UI notification', 'round', {
          stroke: '#64748b',
          fill: 'rgba(100, 116, 139, 0.05)'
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
        preview: `<rect x="12" y="8" width="36" height="16" rx="3" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/><line x1="30" y1="24" x2="30" y2="34" stroke="#64748b" stroke-dasharray="2 2"/>`,
        create: (x, y) => createLifeline(x, y, 'User\n(Client)', 360, {
          stroke: '#1e293b',
          fill: '#ffffff'
        })
      },
      {
        id: 'seq-lifeline',
        name: 'Service Lifeline',
        group: 'Participants',
        preview: `<rect x="10" y="8" width="40" height="16" rx="3" fill="rgba(37,99,235,0.1)" stroke="#2563eb" stroke-width="1.5"/><line x1="30" y1="24" x2="30" y2="34" stroke="#64748b" stroke-dasharray="2 2"/>`,
        create: (x, y) => createLifeline(x, y, 'AuthService', 360, {
          stroke: '#2563eb',
          fill: 'rgba(37, 99, 235, 0.08)'
        })
      },
      {
        id: 'seq-db-lifeline',
        name: 'Database Lifeline',
        group: 'Participants',
        preview: `<rect x="10" y="8" width="40" height="16" rx="3" fill="rgba(30,41,59,0.08)" stroke="#1e293b" stroke-width="1.5"/><line x1="30" y1="24" x2="30" y2="34" stroke="#64748b" stroke-dasharray="2 2"/>`,
        create: (x, y) => createLifeline(x, y, 'Database', 360, {
          stroke: '#1e293b',
          fill: 'rgba(30, 41, 59, 0.08)'
        })
      },
      {
        id: 'seq-sync-msg',
        name: 'Sync Message',
        group: 'Messages',
        preview: `<line x1="8" y1="19" x2="48" y2="19" stroke="#2563eb" stroke-width="1.5"/><polygon points="48,19 40,16 40,22" fill="#2563eb"/>`,
        create: (x, y) => ({
          t: 'line',
          id: nid(),
          route: 'straight',
          p: [[x, y], [x + 200, y]],
          stroke: '#2563eb',
          sw: 1.5,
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
        preview: `<line x1="8" y1="19" x2="48" y2="19" stroke="#7c3aed" stroke-width="1.5"/><path d="M42 15l6 4-6 4" fill="none" stroke="#7c3aed" stroke-width="1.5"/>`,
        create: (x, y) => ({
          t: 'line',
          id: nid(),
          route: 'straight',
          p: [[x, y], [x + 200, y]],
          stroke: '#7c3aed',
          sw: 1.5,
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
        preview: `<line x1="8" y1="19" x2="48" y2="19" stroke="#64748b" stroke-width="1.5" stroke-dasharray="3 3"/><path d="M42 15l6 4-6 4" fill="none" stroke="#64748b" stroke-width="1.5"/>`,
        create: (x, y) => ({
          t: 'line',
          id: nid(),
          route: 'straight',
          p: [[x, y], [x + 200, y]],
          stroke: '#64748b',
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
        preview: `<rect x="6" y="6" width="48" height="26" rx="2" fill="none" stroke="#64748b" stroke-width="1.5"/><polygon points="6,6 20,6 24,13 6,13" fill="#64748b" fill-opacity="0.15"/><text x="9" y="11" font-size="6" font-weight="700">alt</text>`,
        create: (x, y) => createBox(x, y, 320, 160, 'alt [valid credentials]', 'frame', {
          fill: 'rgba(37, 99, 235, 0.02)',
          stroke: '#94a3b8',
          sw: 1
        })
      },
      {
        id: 'seq-loop-frame',
        name: 'Loop Frame',
        group: 'Fragments',
        preview: `<rect x="6" y="6" width="48" height="26" rx="2" fill="none" stroke="#64748b" stroke-width="1.5"/><polygon points="6,6 22,6 26,13 6,13" fill="#64748b" fill-opacity="0.15"/><text x="8" y="11" font-size="6" font-weight="700">loop</text>`,
        create: (x, y) => createBox(x, y, 320, 140, 'loop [for each item]', 'frame', {
          fill: 'rgba(100, 116, 139, 0.02)',
          stroke: '#94a3b8',
          sw: 1
        })
      },
      {
        id: 'seq-self-msg',
        name: 'Self Message (Loopback)',
        group: 'Messages',
        preview: `<path d="M12 14h24v12h-24" fill="none" stroke="#2563eb" stroke-width="1.5"/><polygon points="12,26 18,23 18,29" fill="#2563eb"/>`,
        create: (x, y) => ({
          t: 'line',
          id: nid(),
          route: 'poly',
          p: [[x, y], [x + 50, y], [x + 50, y + 30], [x, y + 30]],
          stroke: '#2563eb',
          sw: 1.5,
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
        preview: `<rect x="6" y="6" width="48" height="26" rx="2" fill="none" stroke="#dc2626" stroke-width="1.5"/><polygon points="6,6 26,6 30,13 6,13" fill="#dc2626" fill-opacity="0.15"/><text x="8" y="11" font-size="5" font-weight="700" fill="#dc2626">crit</text>`,
        create: (x, y) => createBox(x, y, 320, 140, 'critical [atomic lock]', 'frame', {
          fill: 'rgba(220, 38, 38, 0.02)',
          stroke: '#ef4444',
          sw: 1
        })
      },
      {
        id: 'seq-par-frame',
        name: 'Parallel (Par) Frame',
        group: 'Fragments',
        preview: `<rect x="6" y="6" width="48" height="26" rx="2" fill="none" stroke="#10b981" stroke-width="1.5"/><polygon points="6,6 22,6 26,13 6,13" fill="#10b981" fill-opacity="0.15"/><text x="9" y="11" font-size="6" font-weight="700" fill="#10b981">par</text>`,
        create: (x, y) => createBox(x, y, 320, 150, 'par [concurrent tasks]', 'frame', {
          fill: 'rgba(16, 185, 129, 0.02)',
          stroke: '#10b981',
          sw: 1
        })
      },
      {
        id: 'seq-opt-frame',
        name: 'Optional (Opt) Frame',
        group: 'Fragments',
        preview: `<rect x="6" y="6" width="48" height="26" rx="2" fill="none" stroke="#0284c7" stroke-width="1.5"/><polygon points="6,6 22,6 26,13 6,13" fill="#0284c7" fill-opacity="0.15"/><text x="9" y="11" font-size="6" font-weight="700" fill="#0284c7">opt</text>`,
        create: (x, y) => createBox(x, y, 320, 130, 'opt [has discount coupon]', 'frame', {
          fill: 'rgba(2, 132, 199, 0.02)',
          stroke: '#0284c7',
          sw: 1
        })
      },
      {
        id: 'seq-break-frame',
        name: 'Break (Exception) Frame',
        group: 'Fragments',
        preview: `<rect x="6" y="6" width="48" height="26" rx="2" fill="none" stroke="#f59e0b" stroke-width="1.5"/><polygon points="6,6 26,6 30,13 6,13" fill="#f59e0b" fill-opacity="0.15"/><text x="8" y="11" font-size="5" font-weight="700" fill="#f59e0b">brk</text>`,
        create: (x, y) => createBox(x, y, 320, 120, 'break [balance < amount]', 'frame', {
          fill: 'rgba(245, 158, 11, 0.02)',
          stroke: '#f59e0b',
          sw: 1
        })
      },
      {
        id: 'seq-found-msg',
        name: 'Found Message (Inbound)',
        group: 'Messages',
        preview: `<circle cx="10" cy="19" r="4" fill="#2563eb"/><line x1="14" y1="19" x2="48" y2="19" stroke="#2563eb" stroke-width="1.5"/><polygon points="48,19 40,16 40,22" fill="#2563eb"/>`,
        create: (x, y) => ({
          t: 'line',
          id: nid(),
          route: 'straight',
          p: [[x, y], [x + 180, y]],
          stroke: '#2563eb',
          sw: 1.5,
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
        preview: `<rect x="8" y="10" width="44" height="18" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/>`,
        create: (x, y) => createBox(x, y, 140, 54, 'CUSTOMER', 'rect', {
          stroke: '#1e293b',
          fill: '#ffffff',
          fs: 13
        })
      },
      {
        id: 'er-weak-entity',
        name: 'Weak Entity',
        group: 'Chen Notation',
        preview: `<rect x="6" y="8" width="48" height="22" fill="#ffffff" stroke="#1e293b" stroke-width="1.2"/><rect x="10" y="12" width="40" height="14" fill="none" stroke="#1e293b" stroke-width="1.2"/>`,
        create: (x, y) => createBox(x, y, 140, 54, 'DEPENDENT', 'weak-entity', {
          stroke: '#1e293b',
          fill: '#ffffff'
        })
      },
      {
        id: 'er-relationship',
        name: 'Relationship',
        group: 'Chen Notation',
        preview: `<polygon points="30,8 52,19 30,30 8,19" fill="#ffffff" stroke="#2563eb" stroke-width="1.5"/>`,
        create: (x, y) => createBox(x, y, 150, 75, 'Places', 'diamond', {
          stroke: '#2563eb',
          fill: 'rgba(37, 99, 235, 0.06)'
        })
      },
      {
        id: 'er-weak-rel',
        name: 'Weak Relationship',
        group: 'Chen Notation',
        preview: `<polygon points="30,7 53,19 30,31 7,19" fill="#ffffff" stroke="#2563eb" stroke-width="1.2"/><polygon points="30,11 46,19 30,27 14,19" fill="none" stroke="#2563eb" stroke-width="1.2"/>`,
        create: (x, y) => createBox(x, y, 150, 75, 'Identifies', 'weak-rel', {
          stroke: '#2563eb',
          fill: 'rgba(37, 99, 235, 0.06)'
        })
      },
      {
        id: 'er-attribute',
        name: 'Attribute',
        group: 'Attributes',
        preview: `<ellipse cx="30" cy="19" rx="22" ry="11" fill="#ffffff" stroke="#64748b" stroke-width="1.5"/>`,
        create: (x, y) => createBox(x, y, 110, 44, 'email', 'ellipse', {
          stroke: '#64748b',
          fill: '#ffffff',
          fs: 11
        })
      },
      {
        id: 'er-key-attr',
        name: 'Key Attribute (PK)',
        group: 'Attributes',
        preview: `<ellipse cx="30" cy="19" rx="22" ry="11" fill="#ffffff" stroke="#2563eb" stroke-width="1.5"/><line x1="18" y1="23" x2="42" y2="23" stroke="#2563eb" stroke-width="1.5"/>`,
        create: (x, y) => createBox(x, y, 120, 46, 'id (PK)', 'ellipse', {
          stroke: '#2563eb',
          fill: 'rgba(37, 99, 235, 0.08)',
          fs: 11
        })
      },
      {
        id: 'er-multi-attr',
        name: 'Multivalued Attribute',
        group: 'Attributes',
        preview: `<ellipse cx="30" cy="19" rx="23" ry="12" fill="#ffffff" stroke="#64748b" stroke-width="1.2"/><ellipse cx="30" cy="19" rx="18" ry="8" fill="none" stroke="#64748b" stroke-width="1.2"/>`,
        create: (x, y) => createBox(x, y, 120, 50, 'phone_numbers', 'multivalued-attr', {
          stroke: '#64748b',
          fill: '#ffffff',
          fs: 11
        })
      },
      {
        id: 'er-crows-table',
        name: "Crow's Foot Entity Table",
        group: "Crow's Foot Notation",
        preview: `<rect x="8" y="7" width="44" height="24" rx="2" fill="#ffffff" stroke="#1e293b" stroke-width="1.2"/><rect x="8" y="7" width="44" height="8" fill="rgba(37,99,235,0.15)"/><line x1="8" y1="15" x2="52" y2="15" stroke="#1e293b" stroke-width="1"/>`,
        create: (x, y) => createTable(x, y, 210, 'Customer\nid | uuid | PK\nfirst_name | text\nlast_name | text\nemail | text | UNIQUE', {
          stroke: '#1e293b',
          fill: 'rgba(37, 99, 235, 0.1)'
        })
      },
      {
        id: 'er-crows-line-1m',
        name: '1-to-Many Relationship',
        group: "Crow's Foot Notation",
        preview: `<line x1="12" y1="19" x2="48" y2="19" stroke="#1e293b" stroke-width="1.5"/><line x1="18" y1="13" x2="18" y2="25" stroke="#1e293b" stroke-width="1.5"/><path d="M40 13l8 6-8 6M40 19l8 0" stroke="#1e293b" stroke-width="1.5" fill="none"/>`,
        create: (x, y) => ({
          t: 'line',
          id: nid(),
          route: 'elbow',
          p: [[x, y], [x + 180, y]],
          stroke: '#1e293b',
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
        preview: `<ellipse cx="30" cy="19" rx="22" ry="11" fill="#ffffff" stroke="#64748b" stroke-width="1.5" stroke-dasharray="3 2"/>`,
        create: (x, y) => createBox(x, y, 110, 44, 'age (calc)', 'ellipse', {
          stroke: '#64748b',
          fill: '#ffffff',
          dash: 'dashed',
          fs: 11
        })
      },
      {
        id: 'er-assoc-entity',
        name: 'Associative Entity',
        group: 'Chen Notation',
        preview: `<rect x="8" y="9" width="44" height="20" rx="3" fill="#ffffff" stroke="#2563eb" stroke-width="1.5"/><polygon points="30,11 48,19 30,27 12,19" fill="none" stroke="#2563eb" stroke-width="1.2"/>`,
        create: (x, y) => createBox(x, y, 150, 70, 'ORDER_ITEM\n(quantity, price)', 'associative-entity', {
          stroke: '#2563eb',
          fill: 'rgba(37, 99, 235, 0.04)'
        })
      },
      {
        id: 'er-crows-line-11',
        name: '1-to-1 Relationship',
        group: "Crow's Foot Notation",
        preview: `<line x1="12" y1="19" x2="48" y2="19" stroke="#1e293b" stroke-width="1.5"/><line x1="18" y1="13" x2="18" y2="25" stroke="#1e293b" stroke-width="1.5"/><line x1="42" y1="13" x2="42" y2="25" stroke="#1e293b" stroke-width="1.5"/>`,
        create: (x, y) => ({
          t: 'line',
          id: nid(),
          route: 'elbow',
          p: [[x, y], [x + 180, y]],
          stroke: '#1e293b',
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
        preview: `<line x1="12" y1="19" x2="48" y2="19" stroke="#1e293b" stroke-width="1.5"/><path d="M20 13l-8 6 8 6M20 19l-8 0" stroke="#1e293b" stroke-width="1.5" fill="none"/><path d="M40 13l8 6-8 6M40 19l8 0" stroke="#1e293b" stroke-width="1.5" fill="none"/>`,
        create: (x, y) => ({
          t: 'line',
          id: nid(),
          route: 'elbow',
          p: [[x, y], [x + 180, y]],
          stroke: '#1e293b',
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
        preview: `<ellipse cx="30" cy="19" rx="22" ry="11" fill="#ffffff" stroke="#7c3aed" stroke-width="1.5"/><line x1="22" y1="23" x2="16" y2="29" stroke="#7c3aed" stroke-width="1.2"/><line x1="38" y1="23" x2="44" y2="29" stroke="#7c3aed" stroke-width="1.2"/>`,
        create: (x, y) => createBox(x, y, 120, 48, 'Address\n(street, city, zip)', 'ellipse', {
          stroke: '#7c3aed',
          fill: 'rgba(124, 58, 237, 0.05)',
          fs: 11
        })
      },
      {
        id: 'er-cardinality-01',
        name: 'Zero-or-One Relationship',
        group: "Crow's Foot Notation",
        preview: `<line x1="12" y1="19" x2="48" y2="19" stroke="#1e293b" stroke-width="1.5"/><circle cx="20" cy="19" r="4" fill="#ffffff" stroke="#1e293b" stroke-width="1.2"/><line x1="42" y1="13" x2="42" y2="25" stroke="#1e293b" stroke-width="1.5"/>`,
        create: (x, y) => ({
          t: 'line',
          id: nid(),
          route: 'elbow',
          p: [[x, y], [x + 180, y]],
          stroke: '#1e293b',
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
        preview: `<line x1="12" y1="19" x2="48" y2="19" stroke="#1e293b" stroke-width="1.5"/><circle cx="20" cy="19" r="4" fill="#ffffff" stroke="#1e293b" stroke-width="1.2"/><path d="M40 13l8 6-8 6M40 19l8 0" stroke="#1e293b" stroke-width="1.5" fill="none"/>`,
        create: (x, y) => ({
          t: 'line',
          id: nid(),
          route: 'elbow',
          p: [[x, y], [x + 180, y]],
          stroke: '#1e293b',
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
        preview: `<polygon points="30,9 48,29 12,29" fill="#ffffff" stroke="#059669" stroke-width="1.5"/><text x="30" y="25" font-size="7" font-weight="700" text-anchor="middle" fill="#059669">IS-A</text>`,
        create: (x, y) => createBox(x, y, 70, 60, 'IS-A', 'isa-tri', {
          stroke: '#059669',
          fill: 'rgba(5, 150, 105, 0.08)',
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
        preview: `<polygon points="30,8 48,19 30,30 12,19" fill="#ffffff" stroke="#ef4444" stroke-width="1.5"/><circle cx="30" cy="19" r="4" fill="#ef4444"/>`,
        create: (x, y) => createBox(x, y, 140, 70, 'Milestone M1\nBeta Release\n2026-Q1', 'milestone', {
          stroke: '#ef4444',
          fill: 'rgba(239, 68, 68, 0.08)'
        })
      },
      {
        id: 'time-phase',
        name: 'Phase / Interval Bar',
        group: 'Phases & Duration',
        preview: `<rect x="6" y="10" width="48" height="18" rx="9" fill="rgba(37,99,235,0.15)" stroke="#2563eb" stroke-width="1.5"/><text x="14" y="22" font-size="7" fill="#2563eb">Phase</text>`,
        create: (x, y) => createBox(x, y, 220, 50, 'Phase 1: Architecture & Design\nDuration: 3 Weeks', 'phase', {
          stroke: '#2563eb',
          fill: 'rgba(37, 99, 235, 0.08)'
        })
      },
      {
        id: 'time-event-pin',
        name: 'Event Pin Marker',
        group: 'Milestones & Events',
        preview: `<circle cx="30" cy="14" r="6" fill="#10b981"/><line x1="30" y1="20" x2="30" y2="30" stroke="#10b981" stroke-width="2"/>`,
        create: (x, y) => createBox(x, y, 120, 60, 'Security Audit\nApproved', 'event-pin', {
          stroke: '#10b981',
          fill: 'rgba(16, 185, 129, 0.08)'
        })
      },
      {
        id: 'time-date-marker',
        name: 'Date Line (Today)',
        group: 'Markers',
        preview: `<line x1="30" y1="6" x2="30" y2="32" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="3 2"/><rect x="18" y="6" width="24" height="10" rx="3" fill="#dc2626"/><text x="30" y="13" font-size="6" fill="#fff" text-anchor="middle">TODAY</text>`,
        create: (x, y) => createBox(x, y, 80, 200, 'TODAY', 'date-line', {
          stroke: '#dc2626',
          fill: '#dc2626'
        })
      },
      {
        id: 'time-track',
        name: 'Timeline Swimlane Track',
        group: 'Tracks & Organization',
        preview: `<rect x="6" y="8" width="48" height="22" rx="3" fill="none" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3 3"/><rect x="6" y="8" width="16" height="22" fill="#64748b" fill-opacity="0.1"/>`,
        create: (x, y) => createZone(x, y, 640, 100, 'Backend Stream · API & Services')
      },
      {
        id: 'time-callout',
        name: 'Callout Note',
        group: 'Annotations',
        preview: `<rect x="8" y="8" width="44" height="20" rx="2" fill="#fffbeb" stroke="#d97706" stroke-width="1.2"/><path d="M22 28l4 4 2-4" fill="#fffbeb" stroke="#d97706"/>`,
        create: (x, y) => createBox(x, y, 150, 60, 'Note / Dependency\nRequires approval', 'callout', {
          stroke: '#d97706',
          fill: '#fffbeb',
          tc: '#78350f'
        })
      },
      {
        id: 'time-progress',
        name: 'Progress Status Bar',
        group: 'Phases & Duration',
        preview: `<rect x="6" y="11" width="48" height="16" rx="8" fill="#ffffff" stroke="#2563eb" stroke-width="1.5"/><rect x="8" y="13" width="32" height="12" rx="6" fill="#2563eb" fill-opacity="0.25"/>`,
        create: (x, y) => createBox(x, y, 220, 44, 'API Integration (75%)\nIn QA Testing', 'progress-bar', {
          stroke: '#2563eb',
          fill: '#ffffff'
        })
      },
      {
        id: 'time-version-pill',
        name: 'Version Release Pill',
        group: 'Milestones & Events',
        preview: `<rect x="8" y="12" width="44" height="14" rx="7" fill="rgba(16,185,129,0.15)" stroke="#10b981" stroke-width="1.2"/><text x="30" y="22" font-size="7" font-weight="700" text-anchor="middle" fill="#047857">v2.4.0</text>`,
        create: (x, y) => createBox(x, y, 130, 36, 'v2.4.0 RELEASE', 'round', {
          stroke: '#10b981',
          fill: 'rgba(16, 185, 129, 0.12)',
          tc: '#047857',
          fs: 11
        })
      },
      {
        id: 'time-blocker',
        name: 'Blocker / Risk Flag',
        group: 'Annotations',
        preview: `<rect x="8" y="8" width="44" height="20" rx="3" fill="#fef2f2" stroke="#dc2626" stroke-width="1.2"/><path d="M14 13h10l-2 4 2 4h-10v5" fill="none" stroke="#dc2626" stroke-width="1.2"/>`,
        create: (x, y) => createBox(x, y, 140, 56, 'BLOCKER: API Quota\nAwaiting approval', 'callout', {
          stroke: '#dc2626',
          fill: '#fef2f2',
          tc: '#991b1b',
          fs: 10
        })
      },
      {
        id: 'time-quarter',
        name: 'Quarter Container Zone',
        group: 'Tracks & Organization',
        preview: `<rect x="6" y="6" width="48" height="26" rx="4" fill="rgba(37,99,235,0.06)" stroke="#2563eb" stroke-width="1.2" stroke-dasharray="3 2"/><text x="12" y="16" font-size="7" font-weight="700" fill="#2563eb">Q1 2026</text>`,
        create: (x, y) => createZone(x, y, 380, 240, 'Q1 2026 · Foundation & Alpha')
      },
      {
        id: 'time-sprint',
        name: 'Agile Sprint Bar',
        group: 'Phases & Duration',
        preview: `<rect x="6" y="10" width="48" height="18" rx="4" fill="rgba(5,150,105,0.15)" stroke="#059669" stroke-width="1.2"/><text x="12" y="22" font-size="7" font-weight="600" fill="#059669">Sprint 24</text>`,
        create: (x, y) => createBox(x, y, 180, 48, 'Sprint 42 (2 Weeks)\nAuth & Onboarding', 'round', {
          stroke: '#059669',
          fill: 'rgba(5, 150, 105, 0.08)',
          tc: '#065f46'
        })
      },
      {
        id: 'time-release-gate',
        name: 'Go / No-Go Decision Gate',
        group: 'Milestones & Events',
        preview: `<polygon points="30,8 50,19 30,30 10,19" fill="#ffffff" stroke="#d97706" stroke-width="1.5"/><circle cx="30" cy="19" r="4" fill="#d97706"/>`,
        create: (x, y) => createBox(x, y, 150, 80, 'Release Gate G2\nGo / No-Go Decision', 'diamond', {
          stroke: '#d97706',
          fill: 'rgba(217, 119, 6, 0.08)'
        })
      }
    ]
  },

  // 6. High-Level
  'high-level': {
    id: 'high-level',
    name: 'High-Level',
    description: 'C4 model System Context, high-level structural overviews, and executive architecture',
    templateKey: 'High-Level',
    components: [
      {
        id: 'c4-person',
        name: 'Person / User',
        group: 'Actors & Users',
        preview: `<circle cx="30" cy="14" r="5" fill="#0284c7"/><path d="M20 28c0-5 5-7 10-7s10 2 10 7" fill="#0284c7"/><rect x="10" y="7" width="40" height="24" rx="3" fill="none" stroke="#0284c7" stroke-width="1.2"/>`,
        create: (x, y) => createBox(x, y, 170, 80, 'Banking Customer\n[Person]\nA customer with bank accounts', 'c4-person', {
          fill: '#0284c7',
          stroke: '#0369a1',
          tc: '#ffffff'
        })
      },
      {
        id: 'c4-system',
        name: 'Core Software System',
        group: 'Systems & Containers',
        preview: `<rect x="6" y="7" width="48" height="24" rx="4" fill="#1e40af" stroke="#1d4ed8" stroke-width="1.5"/><text x="14" y="21" font-size="7" fill="#ffffff" font-weight="600">System</text>`,
        create: (x, y) => createBox(x, y, 200, 90, 'Internet Banking System\n[Software System]\nAllows customers to view accounts & make payments', 'c4-system', {
          fill: '#1e40af',
          stroke: '#1d4ed8',
          tc: '#ffffff'
        })
      },
      {
        id: 'c4-external',
        name: 'External Software System',
        group: 'Systems & Containers',
        preview: `<rect x="6" y="7" width="48" height="24" rx="4" fill="#64748b" stroke="#475569" stroke-width="1.5"/><text x="12" y="21" font-size="7" fill="#ffffff">External</text>`,
        create: (x, y) => createBox(x, y, 190, 85, 'Mainframe Banking\n[External System]\nStores core accounts and transactions', 'c4-external', {
          fill: '#64748b',
          stroke: '#475569',
          tc: '#ffffff'
        })
      },
      {
        id: 'c4-container-web',
        name: 'Web Application Container',
        group: 'Systems & Containers',
        preview: `<rect x="6" y="7" width="48" height="24" rx="4" fill="#2563eb" stroke="#1d4ed8" stroke-width="1.5"/><text x="14" y="21" font-size="7" fill="#ffffff">Web App</text>`,
        create: (x, y) => createBox(x, y, 180, 85, 'Single-Page Application\n[Container: React]\nDelivers banking features in browser', 'c4-container', {
          fill: '#2563eb',
          stroke: '#1d4ed8',
          tc: '#ffffff'
        })
      },
      {
        id: 'c4-container-db',
        name: 'Database Container',
        group: 'Systems & Containers',
        preview: `<path d="M14 10a16 4 0 0 1 32 0v16a16 4 0 0 1 -32 0z" fill="#1e3a8a" stroke="#172554" stroke-width="1.2"/><path d="M14 10a16 4 0 0 0 32 0" fill="none" stroke="#93c5fd"/>`,
        create: (x, y) => createBox(x, y, 170, 85, 'Relational Database\n[Container: PostgreSQL]\nStores user credentials and audit logs', 'cyl', {
          fill: '#1e3a8a',
          stroke: '#172554',
          tc: '#ffffff'
        })
      },
      {
        id: 'c4-boundary',
        name: 'Enterprise / System Boundary',
        group: 'Boundaries',
        preview: `<rect x="6" y="6" width="48" height="26" rx="4" fill="none" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4 2"/><text x="10" y="14" font-size="7" fill="#64748b">Boundary</text>`,
        create: (x, y) => createZone(x, y, 520, 320, 'Internet Banking System Boundary')
      },
      {
        id: 'c4-mobile',
        name: 'Mobile App Container',
        group: 'Systems & Containers',
        preview: `<rect x="8" y="7" width="44" height="24" rx="4" fill="#0891b2" stroke="#0e7490" stroke-width="1.5"/><text x="14" y="21" font-size="7" fill="#ffffff">Mobile</text>`,
        create: (x, y) => createBox(x, y, 180, 85, 'Mobile App\n[Container: React Native]\nDelivers iOS & Android experience', 'c4-container', {
          fill: '#0891b2',
          stroke: '#0e7490',
          tc: '#ffffff'
        })
      },
      {
        id: 'c4-container-api',
        name: 'Backend API Service',
        group: 'Systems & Containers',
        preview: `<rect x="8" y="7" width="44" height="24" rx="4" fill="#4f46e5" stroke="#4338ca" stroke-width="1.5"/><text x="14" y="21" font-size="7" fill="#ffffff">API Svc</text>`,
        create: (x, y) => createBox(x, y, 190, 85, 'Core API Service\n[Container: Go / Gin]\nProvides JSON REST endpoints', 'c4-container', {
          fill: '#4f46e5',
          stroke: '#4338ca',
          tc: '#ffffff'
        })
      },
      {
        id: 'c4-broker',
        name: 'Event Streaming System',
        group: 'Systems & Containers',
        preview: `<rect x="6" y="9" width="48" height="20" rx="10" fill="#ffffff" stroke="#7c3aed" stroke-width="1.5"/><line x1="22" y1="9" x2="22" y2="29" stroke="#7c3aed" stroke-width="1"/><line x1="30" y1="9" x2="30" y2="29" stroke="#7c3aed" stroke-width="1"/>`,
        create: (x, y) => createBox(x, y, 190, 80, 'Event Streaming Platform\n[System: Apache Kafka]\nReal-time event backbone', 'queue', {
          fill: 'rgba(124, 58, 237, 0.08)',
          stroke: '#7c3aed'
        })
      },
      {
        id: 'c4-system-ext',
        name: 'Third-Party SaaS Platform',
        group: 'Systems & Containers',
        preview: `<rect x="6" y="7" width="48" height="24" rx="4" fill="#475569" stroke="#334155" stroke-width="1.5"/><text x="11" y="21" font-size="7" fill="#ffffff">SaaS API</text>`,
        create: (x, y) => createBox(x, y, 190, 85, 'Stripe Payments API\n[External SaaS Platform]\nPCI-compliant card processing', 'c4-external', {
          fill: '#475569',
          stroke: '#334155',
          tc: '#ffffff'
        })
      },
      {
        id: 'c4-component-controller',
        name: 'REST API Controller',
        group: 'C4 Components',
        preview: `<rect x="8" y="7" width="44" height="24" rx="3" fill="#0284c7" stroke="#0369a1" stroke-width="1.2"/><text x="12" y="21" font-size="6" fill="#ffffff">Controller</text>`,
        create: (x, y) => createBox(x, y, 180, 80, 'AccountsController\n[Component: REST Controller]\nHandles HTTP requests & validation', 'c4-container', {
          fill: '#0284c7',
          stroke: '#0369a1',
          tc: '#ffffff'
        })
      },
      {
        id: 'c4-component-service',
        name: 'Business Domain Service',
        group: 'C4 Components',
        preview: `<rect x="8" y="7" width="44" height="24" rx="3" fill="#6366f1" stroke="#4f46e5" stroke-width="1.2"/><text x="13" y="21" font-size="6" fill="#ffffff">Domain Svc</text>`,
        create: (x, y) => createBox(x, y, 180, 80, 'TransferService\n[Component: Domain Service]\nExecutes account balance rules', 'c4-container', {
          fill: '#6366f1',
          stroke: '#4f46e5',
          tc: '#ffffff'
        })
      },
      {
        id: 'c4-component-repo',
        name: 'Data Repository Component',
        group: 'C4 Components',
        preview: `<rect x="8" y="7" width="44" height="24" rx="3" fill="#0d9488" stroke="#0f766e" stroke-width="1.2"/><text x="14" y="21" font-size="6" fill="#ffffff">Repository</text>`,
        create: (x, y) => createBox(x, y, 180, 80, 'AccountRepository\n[Component: Data Access]\nCRUD operations with ORM', 'c4-container', {
          fill: '#0d9488',
          stroke: '#0f766e',
          tc: '#ffffff'
        })
      }
    ]
  },

  // 7. Process
  process: {
    id: 'process',
    name: 'Process',
    description: 'BPMN 2.0 business processes, task workflows, and decision gateways',
    templateKey: 'Process',
    components: [
      {
        id: 'bpmn-start',
        name: 'Start Event',
        group: 'Events',
        preview: `<circle cx="30" cy="19" r="11" fill="#ffffff" stroke="#10b981" stroke-width="1.8"/>`,
        create: (x, y) => createBox(x, y, 54, 54, 'Order\nReceived', 'bpmn-start', {
          stroke: '#10b981',
          fill: '#ffffff',
          fs: 10
        })
      },
      {
        id: 'bpmn-intermediate',
        name: 'Intermediate Event',
        group: 'Events',
        preview: `<circle cx="30" cy="19" r="12" fill="#ffffff" stroke="#f59e0b" stroke-width="1.2"/><circle cx="30" cy="19" r="9" fill="none" stroke="#f59e0b" stroke-width="1.2"/>`,
        create: (x, y) => createBox(x, y, 54, 54, 'Wait 24h\nTimer', 'bpmn-intermediate', {
          stroke: '#f59e0b',
          fill: '#ffffff',
          fs: 10
        })
      },
      {
        id: 'bpmn-end',
        name: 'End Event',
        group: 'Events',
        preview: `<circle cx="30" cy="19" r="11" fill="#ffffff" stroke="#dc2626" stroke-width="3.5"/>`,
        create: (x, y) => createBox(x, y, 54, 54, 'Order\nFulfilled', 'bpmn-end', {
          stroke: '#dc2626',
          sw: 3.5,
          fill: '#ffffff',
          fs: 10
        })
      },
      {
        id: 'bpmn-task',
        name: 'Task / Activity',
        group: 'Activities',
        preview: `<rect x="8" y="9" width="44" height="20" rx="4" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/>`,
        create: (x, y) => createBox(x, y, 150, 64, 'Process Payment\nAuthorize transaction', 'round', {
          stroke: '#1e293b',
          fill: '#ffffff'
        })
      },
      {
        id: 'bpmn-user-task',
        name: 'User Task',
        group: 'Activities',
        preview: `<rect x="8" y="9" width="44" height="20" rx="4" fill="#ffffff" stroke="#2563eb" stroke-width="1.5"/><circle cx="15" cy="15" r="2.5" fill="#2563eb"/><path d="M11 22c0-2 2-3 4-3s4 1 4 3" fill="#2563eb"/>`,
        create: (x, y) => createBox(x, y, 150, 64, 'Review Request\nManual Approval', 'bpmn-user-task', {
          stroke: '#2563eb',
          fill: '#ffffff'
        })
      },
      {
        id: 'bpmn-service-task',
        name: 'Service Task (Automated)',
        group: 'Activities',
        preview: `<rect x="8" y="9" width="44" height="20" rx="4" fill="#ffffff" stroke="#7c3aed" stroke-width="1.5"/><circle cx="15" cy="16" r="3" fill="none" stroke="#7c3aed" stroke-width="1.5"/>`,
        create: (x, y) => createBox(x, y, 150, 64, 'Notify Customer\nSend email / SMS', 'bpmn-service-task', {
          stroke: '#7c3aed',
          fill: '#ffffff'
        })
      },
      {
        id: 'bpmn-xor',
        name: 'Exclusive Gateway (XOR)',
        group: 'Gateways',
        preview: `<polygon points="30,8 50,19 30,30 10,19" fill="#ffffff" stroke="#f59e0b" stroke-width="1.5"/><path d="M26 15l8 8m0-8l-8 8" stroke="#f59e0b" stroke-width="1.8"/>`,
        create: (x, y) => createBox(x, y, 70, 70, '', 'bpmn-gateway-xor', {
          stroke: '#f59e0b',
          fill: 'rgba(245, 158, 11, 0.08)'
        })
      },
      {
        id: 'bpmn-and',
        name: 'Parallel Gateway (AND)',
        group: 'Gateways',
        preview: `<polygon points="30,8 50,19 30,30 10,19" fill="#ffffff" stroke="#0284c7" stroke-width="1.5"/><path d="M30 14v10m-5-5h10" stroke="#0284c7" stroke-width="2"/>`,
        create: (x, y) => createBox(x, y, 70, 70, '', 'bpmn-gateway-and', {
          stroke: '#0284c7',
          fill: 'rgba(2, 132, 199, 0.08)'
        })
      },
      {
        id: 'bpmn-pool',
        name: 'Swimlane Pool',
        group: 'Organization',
        preview: `<rect x="6" y="8" width="48" height="22" rx="2" fill="none" stroke="#64748b" stroke-width="1.2"/><line x1="16" y1="8" x2="16" y2="30" stroke="#64748b"/>`,
        create: (x, y) => createZone(x, y, 680, 140, 'Finance Department Pool')
      },
      {
        id: 'bpmn-timer-start',
        name: 'Timer Start Event',
        group: 'Events',
        preview: `<circle cx="30" cy="19" r="11" fill="#ffffff" stroke="#10b981" stroke-width="1.8"/><circle cx="30" cy="19" r="8" fill="none" stroke="#10b981" stroke-width="1"/><path d="M30 14v5l3 2" stroke="#10b981" stroke-width="1.2" stroke-linecap="round"/>`,
        create: (x, y) => createBox(x, y, 54, 54, 'Daily 9AM\nCron Schedule', 'bpmn-timer', {
          stroke: '#10b981',
          fill: '#ffffff',
          fs: 10
        })
      },
      {
        id: 'bpmn-msg-start',
        name: 'Message Start Event',
        group: 'Events',
        preview: `<circle cx="30" cy="19" r="11" fill="#ffffff" stroke="#2563eb" stroke-width="1.8"/><rect x="23" y="15" width="14" height="8" rx="1" fill="none" stroke="#2563eb" stroke-width="1.2"/>`,
        create: (x, y) => createBox(x, y, 54, 54, 'Webhook\nReceived', 'bpmn-msg', {
          stroke: '#2563eb',
          fill: '#ffffff',
          fs: 10
        })
      },
      {
        id: 'bpmn-manual-task',
        name: 'Manual Task (Human)',
        group: 'Activities',
        preview: `<rect x="8" y="9" width="44" height="20" rx="4" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/><path d="M14 17v-4a1 1 0 0 1 2 0v4m0-3a1 1 0 0 1 2 0v3" stroke="#1e293b" stroke-width="1.2"/>`,
        create: (x, y) => createBox(x, y, 150, 64, 'Package Parcel\nManual Warehouse Step', 'bpmn-manual-task', {
          stroke: '#1e293b',
          fill: '#ffffff'
        })
      },
      {
        id: 'bpmn-event-gateway',
        name: 'Event-Based Gateway',
        group: 'Gateways',
        preview: `<polygon points="30,8 50,19 30,30 10,19" fill="#ffffff" stroke="#f59e0b" stroke-width="1.5"/><circle cx="30" cy="19" r="7" fill="none" stroke="#f59e0b" stroke-width="1.2"/>`,
        create: (x, y) => createBox(x, y, 70, 70, '', 'bpmn-gateway-event', {
          stroke: '#f59e0b',
          fill: 'rgba(245, 158, 11, 0.08)'
        })
      },
      {
        id: 'bpmn-terminate',
        name: 'Terminate End Event',
        group: 'Events',
        preview: `<circle cx="30" cy="19" r="11" fill="#ffffff" stroke="#dc2626" stroke-width="2.5"/><circle cx="30" cy="19" r="5" fill="#dc2626"/>`,
        create: (x, y) => createBox(x, y, 54, 54, 'Terminate\nProcess', 'bpmn-terminate', {
          stroke: '#dc2626',
          fill: '#ffffff',
          fs: 10
        })
      },
      {
        id: 'bpmn-error-end',
        name: 'Error End Event',
        group: 'Events',
        preview: `<circle cx="30" cy="19" r="11" fill="#ffffff" stroke="#dc2626" stroke-width="2.5"/><polygon points="28,14 34,14 30,19 33,19 28,24 30,20 27,20" fill="#dc2626"/>`,
        create: (x, y) => createBox(x, y, 54, 54, 'Payment\nFailed', 'bpmn-error-end', {
          stroke: '#dc2626',
          fill: '#ffffff',
          fs: 10
        })
      },
      {
        id: 'bpmn-sub-process',
        name: 'Collapsed Sub-Process',
        group: 'Activities',
        preview: `<rect x="8" y="8" width="44" height="22" rx="4" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/><rect x="25" y="24" width="10" height="6" rx="1" fill="none" stroke="#1e293b"/><line x1="30" y1="25" x2="30" y2="29" stroke="#1e293b"/><line x1="28" y1="27" x2="32" y2="27" stroke="#1e293b"/>`,
        create: (x, y) => createBox(x, y, 170, 75, 'Fulfill Order\n[Sub-Process]', 'bpmn-sub-process', {
          stroke: '#1e293b',
          fill: '#ffffff'
        })
      },
      {
        id: 'bpmn-data-object',
        name: 'Data Object (Artifact)',
        group: 'Data & Artifacts',
        preview: `<path d="M14 8h24l8 8v16H14z" fill="#ffffff" stroke="#64748b" stroke-width="1.2"/><path d="M38 8v8h8" fill="none" stroke="#64748b"/>`,
        create: (x, y) => createBox(x, y, 120, 60, 'Invoice [Data Object]\nPDF payload', 'document', {
          stroke: '#64748b',
          fill: '#ffffff',
          fs: 11
        })
      }
    ]
  },

  // 8. UML class
  'uml-class': {
    id: 'uml-class',
    name: 'UML class',
    description: 'Object-oriented class structures, attributes, methods, and relationships',
    templateKey: 'UML class',
    components: [
      {
        id: 'uml-class-node',
        name: 'UML Class',
        group: 'Class Types',
        preview: `<rect x="8" y="7" width="44" height="24" rx="2" fill="#ffffff" stroke="#1e293b" stroke-width="1.2"/><rect x="8" y="7" width="44" height="7" fill="rgba(30,41,59,0.08)"/><line x1="8" y1="14" x2="52" y2="14" stroke="#1e293b"/><line x1="8" y1="23" x2="52" y2="23" stroke="#1e293b"/>`,
        create: (x, y) => createTable(x, y, 200, 'Customer\n+id: string\n+name: string\n+email: string\n---\n+register(): bool\n+updateProfile(): void', {
          stroke: '#1e293b',
          fill: 'rgba(30, 41, 59, 0.08)'
        })
      },
      {
        id: 'uml-interface',
        name: 'Interface',
        group: 'Class Types',
        preview: `<rect x="8" y="7" width="44" height="24" rx="2" fill="#ffffff" stroke="#2563eb" stroke-width="1.2"/><text x="12" y="13" font-size="5" fill="#2563eb">&lt;&lt;interface&gt;&gt;</text><line x1="8" y1="16" x2="52" y2="16" stroke="#2563eb"/>`,
        create: (x, y) => createTable(x, y, 210, '<<interface>>\nIPaymentProcessor\n---\n+charge(amount: float): bool\n+refund(txId: string): bool', {
          stroke: '#2563eb',
          fill: 'rgba(37, 99, 235, 0.08)'
        })
      },
      {
        id: 'uml-abstract',
        name: 'Abstract Class',
        group: 'Class Types',
        preview: `<rect x="8" y="7" width="44" height="24" rx="2" fill="#ffffff" stroke="#7c3aed" stroke-width="1.2"/><text x="12" y="13" font-size="5" fill="#7c3aed">&lt;&lt;abstract&gt;&gt;</text><line x1="8" y1="16" x2="52" y2="16" stroke="#7c3aed"/>`,
        create: (x, y) => createTable(x, y, 200, '<<abstract>>\nVehicle\n#speed: int\n#fuel: float\n---\n+accelerate(): void\n+brake(): void', {
          stroke: '#7c3aed',
          fill: 'rgba(124, 58, 237, 0.08)'
        })
      },
      {
        id: 'uml-enum',
        name: 'Enumeration',
        group: 'Class Types',
        preview: `<rect x="8" y="7" width="44" height="24" rx="2" fill="#ffffff" stroke="#059669" stroke-width="1.2"/><text x="12" y="13" font-size="5" fill="#059669">&lt;&lt;enum&gt;&gt;</text><line x1="8" y1="16" x2="52" y2="16" stroke="#059669"/>`,
        create: (x, y) => createTable(x, y, 170, '<<enumeration>>\nOrderStatus\n---\nPENDING\nPROCESSING\nCOMPLETED\nCANCELLED', {
          stroke: '#059669',
          fill: 'rgba(5, 150, 105, 0.08)'
        })
      },
      {
        id: 'uml-package',
        name: 'Package',
        group: 'Grouping',
        preview: `<path d="M8 9h14l4 4h26v16H8z" fill="#ffffff" stroke="#64748b" stroke-width="1.2"/>`,
        create: (x, y) => createBox(x, y, 320, 220, 'com.app.billing', 'package', {
          stroke: '#64748b',
          fill: 'rgba(100, 116, 139, 0.04)'
        })
      },
      {
        id: 'uml-inheritance',
        name: 'Inheritance (Extends)',
        group: 'Relationships',
        preview: `<line x1="10" y1="19" x2="48" y2="19" stroke="#1e293b" stroke-width="1.5"/><polygon points="48,19 38,14 38,24" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/>`,
        create: (x, y) => ({
          t: 'line',
          id: nid(),
          route: 'straight',
          p: [[x, y], [x + 160, y]],
          stroke: '#1e293b',
          sw: 1.2,
          h1: 'none',
          h2: 'tri',
          label: 'extends'
        })
      },
      {
        id: 'uml-realization',
        name: 'Realization (Implements)',
        group: 'Relationships',
        preview: `<line x1="10" y1="19" x2="48" y2="19" stroke="#1e293b" stroke-width="1.5" stroke-dasharray="3 3"/><polygon points="48,19 38,14 38,24" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/>`,
        create: (x, y) => ({
          t: 'line',
          id: nid(),
          route: 'straight',
          p: [[x, y], [x + 160, y]],
          stroke: '#1e293b',
          sw: 1.2,
          dash: 'dashed',
          h1: 'none',
          h2: 'tri',
          label: 'implements'
        })
      },
      {
        id: 'uml-composition',
        name: 'Composition',
        group: 'Relationships',
        preview: `<line x1="10" y1="19" x2="48" y2="19" stroke="#1e293b" stroke-width="1.5"/><polygon points="10,19 16,14 22,19 16,24" fill="#1e293b" stroke="#1e293b"/>`,
        create: (x, y) => ({
          t: 'line',
          id: nid(),
          route: 'straight',
          p: [[x, y], [x + 160, y]],
          stroke: '#1e293b',
          sw: 1.2,
          h1: 'dia',
          h2: 'none',
          label: 'consists of'
        })
      },
      {
        id: 'uml-aggregation',
        name: 'Aggregation',
        group: 'Relationships',
        preview: `<line x1="10" y1="19" x2="48" y2="19" stroke="#1e293b" stroke-width="1.5"/><polygon points="10,19 16,14 22,19 16,24" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/>`,
        create: (x, y) => ({
          t: 'line',
          id: nid(),
          route: 'straight',
          p: [[x, y], [x + 160, y]],
          stroke: '#1e293b',
          sw: 1.2,
          h1: 'dia-open',
          h2: 'none',
          label: 'has a'
        })
      },
      {
        id: 'uml-association',
        name: 'Direct Association',
        group: 'Relationships',
        preview: `<line x1="10" y1="19" x2="48" y2="19" stroke="#1e293b" stroke-width="1.5"/><path d="M42 15l6 4-6 4" fill="none" stroke="#1e293b" stroke-width="1.5"/>`,
        create: (x, y) => ({
          t: 'line',
          id: nid(),
          route: 'straight',
          p: [[x, y], [x + 160, y]],
          stroke: '#1e293b',
          sw: 1.2,
          h1: 'none',
          h2: 'open',
          label: 'uses'
        })
      },
      {
        id: 'uml-dependency',
        name: 'Dependency (..>)',
        group: 'Relationships',
        preview: `<line x1="10" y1="19" x2="48" y2="19" stroke="#64748b" stroke-width="1.5" stroke-dasharray="3 3"/><path d="M42 15l6 4-6 4" fill="none" stroke="#64748b" stroke-width="1.5"/>`,
        create: (x, y) => ({
          t: 'line',
          id: nid(),
          route: 'straight',
          p: [[x, y], [x + 160, y]],
          stroke: '#64748b',
          sw: 1.2,
          dash: 'dashed',
          h1: 'none',
          h2: 'open',
          label: 'depends on'
        })
      },
      {
        id: 'uml-assoc-class',
        name: 'Association Class',
        group: 'Class Types',
        preview: `<rect x="8" y="7" width="44" height="24" rx="2" fill="#ffffff" stroke="#2563eb" stroke-width="1.2"/><rect x="8" y="7" width="44" height="7" fill="rgba(37,99,235,0.12)"/><line x1="8" y1="14" x2="52" y2="14" stroke="#2563eb"/>`,
        create: (x, y) => createTable(x, y, 200, 'Enrollment\n[Association Class]\n---\n+enrolledDate: Date\n+grade: string', {
          stroke: '#2563eb',
          fill: 'rgba(37, 99, 235, 0.08)'
        })
      },
      {
        id: 'uml-record',
        name: 'Value Object / Record',
        group: 'Class Types',
        preview: `<rect x="8" y="7" width="44" height="24" rx="2" fill="#ffffff" stroke="#0891b2" stroke-width="1.2"/><text x="11" y="13" font-size="5" fill="#0891b2">&lt;&lt;record&gt;&gt;</text><line x1="8" y1="16" x2="52" y2="16" stroke="#0891b2"/>`,
        create: (x, y) => createTable(x, y, 190, '<<record>>\nMoney\n---\n+amount: Decimal\n+currency: Currency', {
          stroke: '#0891b2',
          fill: 'rgba(8, 145, 178, 0.08)'
        })
      },
      {
        id: 'uml-utility',
        name: 'Utility Class (Static)',
        group: 'Class Types',
        preview: `<rect x="8" y="7" width="44" height="24" rx="2" fill="#ffffff" stroke="#64748b" stroke-width="1.2"/><text x="11" y="13" font-size="5" fill="#64748b">&lt;&lt;utility&gt;&gt;</text><line x1="8" y1="16" x2="52" y2="16" stroke="#64748b"/>`,
        create: (x, y) => createTable(x, y, 190, '<<utility>>\nHashUtils\n---\n+sha256(data: string): string\n+hmac(key: string): string', {
          stroke: '#64748b',
          fill: 'rgba(100, 116, 139, 0.06)'
        })
      },
      {
        id: 'uml-note',
        name: 'UML Note / Constraint',
        group: 'Grouping',
        preview: `<path d="M10 8h32l8 8v16H10z" fill="#fffbeb" stroke="#d97706" stroke-width="1.2"/><path d="M42 8v8h8" fill="none" stroke="#d97706"/>`,
        create: (x, y) => createBox(x, y, 160, 60, '{ total > 0 }\nInvariant constraint\nvalidated on construct', 'callout', {
          stroke: '#d97706',
          fill: '#fffbeb',
          tc: '#78350f',
          fs: 11
        })
      }
    ]
  },

  // 9. Database schema (matching user prompt: 'atabase schema')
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
        preview: `<rect x="8" y="7" width="44" height="24" rx="2" fill="#ffffff" stroke="#1e293b" stroke-width="1.2"/><rect x="8" y="7" width="44" height="8" fill="rgba(37,99,235,0.18)"/><line x1="8" y1="15" x2="52" y2="15" stroke="#1e293b"/>`,
        create: (x, y) => createTable(x, y, 230, 'users\nid | uuid | PK\nusername | varchar(50) | UNIQUE\nemail | varchar(255)\npassword_hash | text\ncreated_at | timestamp', {
          stroke: '#1e293b',
          fill: 'rgba(37, 99, 235, 0.12)'
        })
      },
      {
        id: 'db-fk-table',
        name: 'Table with Foreign Keys',
        group: 'Tables',
        preview: `<rect x="8" y="7" width="44" height="24" rx="2" fill="#ffffff" stroke="#1e293b" stroke-width="1.2"/><rect x="8" y="7" width="44" height="8" fill="rgba(16,185,129,0.18)"/><line x1="8" y1="15" x2="52" y2="15" stroke="#1e293b"/>`,
        create: (x, y) => createTable(x, y, 230, 'orders\nid | uuid | PK\nuser_id | uuid | FK\ntotal_amount | numeric(10,2)\nstatus | varchar(20)\ncreated_at | timestamp', {
          stroke: '#1e293b',
          fill: 'rgba(16, 185, 129, 0.12)'
        })
      },
      {
        id: 'db-join-table',
        name: 'Join / Bridge Table',
        group: 'Tables',
        preview: `<rect x="8" y="7" width="44" height="24" rx="2" fill="#ffffff" stroke="#1e293b" stroke-width="1.2"/><rect x="8" y="7" width="44" height="8" fill="rgba(124,58,237,0.18)"/><line x1="8" y1="15" x2="52" y2="15" stroke="#1e293b"/>`,
        create: (x, y) => createTable(x, y, 230, 'order_items\nid | uuid | PK\norder_id | uuid | FK\nproduct_id | uuid | FK\nquantity | integer\nunit_price | numeric(10,2)', {
          stroke: '#1e293b',
          fill: 'rgba(124, 58, 237, 0.12)'
        })
      },
      {
        id: 'db-view',
        name: 'SQL View',
        group: 'Tables',
        preview: `<rect x="8" y="7" width="44" height="24" rx="2" fill="#ffffff" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3 2"/><rect x="8" y="7" width="44" height="8" fill="rgba(100,116,139,0.12)"/>`,
        create: (x, y) => createTable(x, y, 220, 'v_active_user_orders [VIEW]\norder_id | uuid\nusername | varchar\ntotal | numeric', {
          stroke: '#64748b',
          fill: 'rgba(100, 116, 139, 0.08)',
          dash: 'dashed'
        })
      },
      {
        id: 'db-rel-fk',
        name: 'Foreign Key (1 to N)',
        group: 'Relationships',
        preview: `<line x1="10" y1="19" x2="48" y2="19" stroke="#1e293b" stroke-width="1.5"/><line x1="16" y1="13" x2="16" y2="25" stroke="#1e293b" stroke-width="1.5"/><path d="M40 13l8 6-8 6M40 19l8 0" stroke="#1e293b" stroke-width="1.5" fill="none"/>`,
        create: (x, y) => ({
          t: 'line',
          id: nid(),
          route: 'elbow',
          p: [[x, y], [x + 180, y]],
          stroke: '#1e293b',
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
        preview: `<rect x="6" y="6" width="48" height="26" rx="4" fill="none" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4 2"/><text x="10" y="14" font-size="7" fill="#64748b">Schema</text>`,
        create: (x, y) => createZone(x, y, 540, 360, 'public schema')
      },
      {
        id: 'db-index-note',
        name: 'Index / Constraint Note',
        group: 'Annotations',
        preview: `<rect x="8" y="8" width="44" height="20" rx="2" fill="#f8fafc" stroke="#64748b" stroke-width="1.2"/><text x="12" y="20" font-size="7" fill="#64748b">INDEX</text>`,
        create: (x, y) => createBox(x, y, 180, 60, 'INDEX idx_users_email\nCREATE UNIQUE INDEX ON users(email)', 'callout', {
          stroke: '#64748b',
          fill: '#f8fafc',
          fs: 11
        })
      },
      {
        id: 'db-mat-view',
        name: 'Materialized View',
        group: 'Tables',
        preview: `<rect x="8" y="7" width="44" height="24" rx="2" fill="#ffffff" stroke="#0284c7" stroke-width="1.2"/><rect x="8" y="7" width="44" height="8" fill="rgba(2,132,199,0.18)"/><line x1="8" y1="15" x2="52" y2="15" stroke="#0284c7"/>`,
        create: (x, y) => createTable(x, y, 230, 'mv_monthly_sales [MAT VIEW]\nyear_month | varchar(7)\ntotal_sales | numeric(12,2)\nrefreshed_at | timestamp', {
          stroke: '#0284c7',
          fill: 'rgba(2, 132, 199, 0.10)'
        })
      },
      {
        id: 'db-audit-table',
        name: 'Audit Log Table',
        group: 'Tables',
        preview: `<rect x="8" y="7" width="44" height="24" rx="2" fill="#ffffff" stroke="#475569" stroke-width="1.2"/><rect x="8" y="7" width="44" height="8" fill="rgba(71,85,105,0.18)"/><line x1="8" y1="15" x2="52" y2="15" stroke="#475569"/>`,
        create: (x, y) => createTable(x, y, 230, 'audit_logs [APPEND ONLY]\nid | bigint | PK\nevent_type | varchar(50)\nactor_id | uuid\npayload | jsonb\nrecorded_at | timestamp', {
          stroke: '#475569',
          fill: 'rgba(71, 85, 105, 0.10)'
        })
      },
      {
        id: 'db-rel-11',
        name: '1-to-1 Unique FK',
        group: 'Relationships',
        preview: `<line x1="10" y1="19" x2="48" y2="19" stroke="#1e293b" stroke-width="1.5"/><line x1="16" y1="13" x2="16" y2="25" stroke="#1e293b" stroke-width="1.5"/><line x1="42" y1="13" x2="42" y2="25" stroke="#1e293b" stroke-width="1.5"/>`,
        create: (x, y) => ({
          t: 'line',
          id: nid(),
          route: 'elbow',
          p: [[x, y], [x + 180, y]],
          stroke: '#1e293b',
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
        preview: `<rect x="8" y="7" width="44" height="24" rx="2" fill="#ffffff" stroke="#059669" stroke-width="1.2"/><rect x="8" y="7" width="44" height="8" fill="rgba(5,150,105,0.18)"/><line x1="8" y1="15" x2="52" y2="15" stroke="#059669"/>`,
        create: (x, y) => createTable(x, y, 210, 'enum_order_status\ncode | varchar(20) | PK\nlabel | varchar(50)\nis_active | boolean', {
          stroke: '#059669',
          fill: 'rgba(5, 150, 105, 0.12)'
        })
      },
      {
        id: 'db-partitioned-table',
        name: 'Partitioned Parent Table',
        group: 'Tables',
        preview: `<rect x="8" y="7" width="44" height="24" rx="2" fill="#ffffff" stroke="#ea580c" stroke-width="1.2"/><rect x="8" y="7" width="44" height="8" fill="rgba(234,88,12,0.18)"/><line x1="8" y1="15" x2="52" y2="15" stroke="#ea580c"/>`,
        create: (x, y) => createTable(x, y, 240, 'events [PARTITION BY RANGE]\nevent_id | uuid | PK\ncreated_at | timestamp | PK\npayload | jsonb', {
          stroke: '#ea580c',
          fill: 'rgba(234, 88, 12, 0.12)'
        })
      },
      {
        id: 'db-rel-01',
        name: 'Zero-to-One Optional FK',
        group: 'Relationships',
        preview: `<line x1="10" y1="19" x2="48" y2="19" stroke="#1e293b" stroke-width="1.5"/><circle cx="16" cy="19" r="4" fill="#ffffff" stroke="#1e293b" stroke-width="1.2"/><line x1="42" y1="13" x2="42" y2="25" stroke="#1e293b" stroke-width="1.5"/>`,
        create: (x, y) => ({
          t: 'line',
          id: nid(),
          route: 'elbow',
          p: [[x, y], [x + 180, y]],
          stroke: '#1e293b',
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
        preview: `<rect x="8" y="8" width="44" height="20" rx="2" fill="#faf5ff" stroke="#7c3aed" stroke-width="1.2"/><text x="11" y="20" font-size="6" fill="#7c3aed">TRIGGER</text>`,
        create: (x, y) => createBox(x, y, 200, 60, 'TRIGGER trg_update_timestamp\nBEFORE UPDATE ON users\nEXECUTE FUNCTION update_ts()', 'callout', {
          stroke: '#7c3aed',
          fill: '#faf5ff',
          tc: '#581c87',
          fs: 11
        })
      }
    ]
  }
};
