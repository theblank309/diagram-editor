/**
 * templates.js - Canonical Starter Templates from cathrynlavery/diagram-design
 * 
 * Implements the 8 canonical editorial diagram designs:
 * 1. Architecture: "Scalable 3-Tier Web Application (AWS Reference Architecture)"
 * 2. Flowchart: "Should you write this as a skill?"
 * 3. Sequence: "Article request, cold cache"
 * 4. ER / data model: "Content platform · data model"
 * 5. Timeline: "Product launch · fourteen months"
 * 6. High-Level: "High-level architecture · End-to-end stack"
 * 7. Process: "Order fulfillment across four teams"
 * 8. Database schema: "Commerce schema · public + billing"
 * 
 * Principles:
 * - Minimal components (target density 4/10: 5-8 nodes max)
 * - Zero overlapping elements
 * - Clean editorial styling with Instrument Serif headings, Geist body, and Geist Mono code
 * - Single focal accent (Red Focus crimson #c8102e, link navy #1f3a5f, ink #1a1a1a, paper #faf9f7)
 */
import { nid, K } from './config.js';

// Base Factory Helpers
const B = (x, y, w, h, text, shape = 'rect', o = {}) => ({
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
  ...o
});

const getCenter = obj => {
  if (!obj) return [0, 0];
  if (Array.isArray(obj)) return obj;
  const w = obj.w || (obj.t === 'table' ? 220 : 140);
  const h = obj.h || (obj.t === 'table' ? 120 : 60);
  return [obj.x + w / 2, obj.y + h / 2];
};

const L = (a, b, o = {}) => {
  const isObjA = a && typeof a === 'object' && a.id;
  const isObjB = b && typeof b === 'object' && b.id;
  const pA = getCenter(a);
  const pB = getCenter(b);
  return {
    t: 'line',
    id: nid(),
    route: o.route || 'step',
    a: isObjA ? a.id : null,
    b: isObjB ? b.id : null,
    p: o.p || [pA, pB],
    stroke: o.stroke || '#1f3a5f',
    sw: o.sw || 1.2,
    dash: o.dash || '',
    h1: o.h1 || 'none',
    h2: o.h2 || 'arrow',
    label: o.label || '',
    mid: o.mid == null ? 0.5 : o.mid,
    ...o
  };
};

const TB = (x, y, w, text, o = {}) => ({
  t: 'table',
  id: nid(),
  x, y, w,
  text,
  fill: 'rgba(26,26,26,0.03)',
  stroke: K.ink,
  sw: 1.2,
  fs: 12,
  tc: K.ink,
  dash: '',
  ...o
});

const LIFE = (x, y, name, h = 300, o = {}) => ({
  t: 'life',
  id: nid(),
  x, y,
  w: 140,
  h,
  text: name,
  fill: K.white,
  stroke: K.ink,
  sw: 1.2,
  fs: 12,
  tc: K.ink,
  ...o
});

const ZN = (x, y, w, h, text, o = {}) => ({
  t: 'box',
  id: nid(),
  shape: 'zone',
  x, y, w, h,
  text,
  fill: 'rgba(26,26,26,0.02)',
  stroke: 'rgba(26,26,26,0.12)',
  sw: 0.8,
  fs: 10,
  tc: 'rgba(26,26,26,0.45)',
  dash: 'dashed',
  ...o
});

const HEADER = (eyebrow, title) => [
  {
    t: 'text',
    id: nid(),
    x: 30,
    y: 35,
    text: eyebrow,
    mono: true,
    fs: 10,
    bold: true,
    tc: '#5a5a5a'
  },
  {
    t: 'text',
    id: nid(),
    x: 30,
    y: 65,
    text: title,
    serif: true,
    fs: 24,
    bold: false,
    tc: '#1a1a1a'
  }
];

const LEG = (x, y, items) => ({
  t: 'legend',
  id: nid(),
  x, y,
  items
});

export const TEMPLATES = {
  // 1. Architecture: Scalable 3-Tier Web Application (AWS Reference Architecture)
  Architecture() {
    const hdr = HEADER('CLOUD ARCHITECTURE · SYSTEM DESIGN', 'Scalable 3-Tier Web Application (AWS Reference Architecture)');

    // Virtual Private Cloud (VPC) and Subnet Boundaries
    const vpc = ZN(380, 150, 700, 395, 'VPC · VIRTUAL PRIVATE CLOUD (10.0.0.0/16)');
    const appSubnet = ZN(610, 185, 205, 345, 'APP SUBNET (10.0.2.0/24)');
    const dataSubnet = ZN(860, 185, 205, 345, 'DATA SUBNET (10.0.3.0/24)');

    // External & Edge Tier Nodes
    const user = B(30, 250, 120, 68, 'User Client\nWeb Browser', 'client', {
      stroke: '#5a5a5a',
      fill: 'rgba(90,90,90,0.06)'
    });

    const mobile = B(30, 380, 120, 72, 'Mobile Client\niOS & Android', 'mobile', {
      stroke: '#5a5a5a',
      fill: 'rgba(90,90,90,0.06)'
    });

    const dns = B(190, 210, 165, 64, 'Traffic Router\nAmazon Route 53', 'aws-route53', {
      stroke: '#1a1a1a',
      fill: '#ffffff'
    });

    const cdn = B(190, 320, 165, 64, 'Edge Delivery\nAmazon CloudFront', 'aws-cloudfront', {
      stroke: '#1a1a1a',
      fill: '#ffffff'
    });

    const s3 = B(190, 430, 165, 68, 'Static Web App\nAmazon S3', 'aws-s3', {
      resourceShape: 'storage',
      stroke: '#1a1a1a',
      fill: '#ffffff'
    });

    // Ingress & Application Tier Nodes
    const alb = B(410, 320, 165, 64, 'Load Balancer\nApplication Load Balancer', 'aws-alb', {
      stroke: '#1a1a1a',
      fill: '#ffffff'
    });

    const webApp = B(630, 220, 165, 64, 'Web Application\nAmazon ECS Service', 'aws-ecs', {
      stroke: '#1a1a1a',
      fill: '#ffffff'
    });

    const queue = B(630, 330, 165, 64, 'Message Queue\nAmazon SQS FIFO', 'aws-sqs', {
      stroke: '#1a1a1a',
      fill: '#ffffff'
    });

    // Focal Asynchronous Worker
    const worker = B(630, 440, 165, 64, 'Background Worker\nAWS Lambda', 'aws-lambda', {
      stroke: '#c8102e',
      fill: 'rgba(200,16,46,0.08)',
      tc: '#c8102e',
      sw: 1.4
    });

    // Data & Storage Tier Nodes
    const cache = B(880, 220, 165, 70, 'Cache Layer\nAmazon ElastiCache Redis', 'aws-elasticache', {
      resourceShape: 'cyl',
      stroke: '#1a1a1a',
      fill: '#ffffff'
    });

    const db = B(880, 330, 165, 70, 'Relational Database\nAmazon RDS PostgreSQL', 'aws-rds', {
      resourceShape: 'cyl',
      stroke: '#1a1a1a',
      fill: '#ffffff'
    });

    const backup = B(880, 440, 165, 68, 'Object Storage\nAmazon S3 Bucket', 'aws-s3', {
      resourceShape: 'storage',
      stroke: '#1a1a1a',
      fill: '#ffffff'
    });

    // Editorial Architecture Legend
    const leg = LEG(30, 570, [
      ['#c8102e', 'Focal — Background Worker (AWS Lambda)'],
      ['#1f3a5f', 'Public HTTPS / TLS Traffic'],
      ['#5a5a5a', 'Private Subnet Internal VPC Traffic']
    ]);

    return [
      ...hdr, vpc, appSubnet, dataSubnet, user, mobile, dns, cdn, s3, alb,
      webApp, queue, worker, cache, db, backup, leg,
      // DNS & Client ingress
      L(user, dns, { p: [[150, 274], [190, 242]], stroke: '#1f3a5f', label: 'DNS lookup', route: 'step' }),
      L(user, cdn, { p: [[150, 294], [190, 342]], stroke: '#1f3a5f', label: 'HTTPS request', route: 'step' }),
      L(mobile, cdn, { p: [[150, 416], [190, 362]], stroke: '#1f3a5f', label: 'Mobile API call', route: 'step' }),
      // CDN to S3 static web build
      L(cdn, s3, { p: [[272, 384], [272, 430]], stroke: '#5a5a5a', dash: '4 3', label: 'serves static app', route: 'step' }),
      // CDN to ALB
      L(cdn, alb, { p: [[355, 352], [410, 352]], stroke: '#1f3a5f', label: 'forward /api', sw: 1.4, route: 'step' }),
      // ALB to ECS Web Application
      L(alb, webApp, { p: [[575, 342], [602, 342], [602, 252], [630, 252]], stroke: '#5a5a5a', label: 'HTTP proxy', route: 'step' }),
      // ECS to ElastiCache
      L(webApp, cache, { p: [[795, 252], [880, 252]], stroke: '#5a5a5a', label: 'cache get / set', route: 'step' }),
      // ECS to RDS
      L(webApp, db, { p: [[795, 268], [837, 268], [837, 365], [880, 365]], stroke: '#5a5a5a', label: 'SQL query', route: 'step' }),
      // ECS to SQS
      L(webApp, queue, { p: [[712, 284], [712, 330]], stroke: '#5a5a5a', label: 'enqueue job', route: 'step' }),
      // SQS to Lambda Worker
      L(queue, worker, { p: [[712, 394], [712, 440]], stroke: '#c8102e', dash: '4 3', label: 'trigger worker', sw: 1.4, route: 'step' }),
      // Worker to S3 Backup
      L(worker, backup, { p: [[795, 472], [880, 472]], stroke: '#5a5a5a', label: 'archive payload', route: 'step' })
    ];
  },

  // 2. Flowchart: Should you write this as a skill?
  Flowchart() {
    const hdr = HEADER('FLOWCHART · DIAGRAM DESIGN', 'Should you write this as a skill?');

    const start = B(50, 140, 140, 54, 'New workflow\nTask identified', 'round', {
      stroke: '#10b981',
      fill: 'rgba(16,185,129,0.06)'
    });

    const step1 = B(240, 137, 160, 60, 'Do it manually once\nValidate the steps', 'rect', {
      stroke: '#2d3142'
    });

    const dec1 = B(450, 122, 160, 90, 'Will you repeat\nit >3 times?', 'diamond', {
      stroke: '#f59e0b',
      fill: 'rgba(245,158,11,0.06)'
    });

    const branch1 = B(450, 260, 160, 54, 'One-off\nKeep manual', 'round', {
      stroke: '#64748b',
      fill: '#f8fafc'
    });

    const dec2 = B(670, 122, 160, 90, 'Reusable across\nprojects?', 'diamond', {
      stroke: '#f59e0b',
      fill: 'rgba(245,158,11,0.06)'
    });

    const branch2 = B(670, 260, 160, 54, 'Project note\nProject-scoped', 'round', {
      stroke: '#64748b',
      fill: '#f8fafc'
    });

    const focalTerminal = B(890, 137, 160, 60, 'Write a skill\nReusable + assets', 'round', {
      stroke: '#c8102e',
      fill: 'rgba(200,16,46,0.08)',
      tc: '#c8102e'
    });

    const leg = LEG(50, 360, [
      ['#10b981', 'Trigger'],
      ['#2d3142', 'Step'],
      ['#f59e0b', 'Decision'],
      ['#c8102e', 'Target skill (Focal)']
    ]);

    return [
      ...hdr, start, step1, dec1, branch1, dec2, branch2, focalTerminal, leg,
      L(start, step1, { stroke: '#2d3142' }),
      L(step1, dec1, { stroke: '#2d3142' }),
      L(dec1, branch1, { stroke: '#64748b', label: 'NO' }),
      L(dec1, dec2, { stroke: '#2d3142', label: 'YES' }),
      L(dec2, branch2, { stroke: '#64748b', label: 'NO' }),
      L(dec2, focalTerminal, { stroke: '#c8102e', label: 'YES', sw: 1.5 })
    ];
  },

  // 3. Sequence: Article request, cold cache
  Sequence() {
    const hdr = HEADER('SEQUENCE · DIAGRAM DESIGN', 'Article request, cold cache');

    const reader = LIFE(70, 120, 'Reader\n(Browser)', 280, { stroke: '#2d3142' });
    const cloudflare = LIFE(310, 120, 'Cloudflare\n(Pages · cache)', 280, { stroke: '#4f5d75' });
    const astro = LIFE(550, 120, 'Astro Origin\n(SSR + MDX)', 280, {
      stroke: '#c8102e',
      fill: 'rgba(200,16,46,0.08)'
    });
    const analytics = LIFE(790, 120, 'Analytics\n(Beacon · async)', 280, { stroke: '#64748b' });

    const leg = LEG(70, 440, [
      ['#c8102e', 'Focal origin'],
      ['#2d3142', 'Synchronous message'],
      ['#64748b', 'Return / Beacon']
    ]);

    return [
      ...hdr, reader, cloudflare, astro, analytics, leg,
      L([140, 180], [380, 180], { stroke: '#2d3142', route: 'straight', label: 'GET /articles/slug' }),
      L([380, 220], [620, 220], { stroke: '#c8102e', route: 'straight', label: 'Cache miss · forward origin', sw: 1.5 }),
      L([620, 260], [380, 260], { stroke: '#4f5d75', route: 'straight', label: '200 · HTML + max-age', dash: 'dashed', h2: 'open' }),
      L([380, 300], [140, 300], { stroke: '#4f5d75', route: 'straight', label: '200 · Edge-cached HTML', dash: 'dashed', h2: 'open' }),
      L([140, 340], [860, 340], { stroke: '#64748b', route: 'straight', label: 'POST /beacon (pageview)', h2: 'open' })
    ];
  },

  // 4. ER / data model: Content platform · data model
  'ER / data model'() {
    const hdr = HEADER('ER / DATA MODEL · DIAGRAM DESIGN', 'Content platform · data model');

    const author = TB(50, 140, 220, 'Author\n# id | uuid | PK\nhandle | text | UQ\nname | text\nbio | text\nsite_url | text', {
      stroke: '#2d3142'
    });

    const article = TB(340, 110, 250, 'Article [AGGREGATE ROOT]\n# id | uuid | PK\ntitle | text\nslug | text | UQ\nbody_mdx | text\npublished_at | timestamptz\n-> author_id | uuid | FK\nstatus | text', {
      stroke: '#c8102e',
      fill: 'rgba(200,16,46,0.08)'
    });

    const tag = TB(670, 140, 210, 'Tag\n# id | uuid | PK\nslug | text | UQ\nname | text\ndescription | text', {
      stroke: '#2d3142'
    });

    const articleTag = TB(500, 340, 220, 'ArticleTag [JOIN]\n-> article_id | uuid | FK\n-> tag_id | uuid | FK', {
      stroke: '#4f5d75',
      fill: 'rgba(79,93,117,0.06)'
    });

    const leg = LEG(50, 450, [
      ['#c8102e', 'Aggregate root (Focal)'],
      ['#2d3142', 'Entity table'],
      ['#4f5d75', 'Join relation']
    ]);

    return [
      ...hdr, author, article, tag, articleTag, leg,
      L(author, article, { stroke: '#2d3142', h1: 'bar', h2: 'crow', label: 'WRITES (1:N)' }),
      L(article, articleTag, { stroke: '#c8102e', h1: 'bar', h2: 'crow', label: 'TAGGED (1:N)' }),
      L(tag, articleTag, { stroke: '#2d3142', h1: 'bar', h2: 'crow', label: '1:N' })
    ];
  },

  // 5. Timeline: Product launch · fourteen months
  Timeline() {
    const hdr = HEADER('TIMELINE · DIAGRAM DESIGN', 'Product launch · fourteen months');

    // Milestones and checkpoints cleanly staggered above and below the line
    const feb = B(80, 135, 140, 54, 'FEB 2025\nFirst post', 'milestone', {
      stroke: '#4f5d75'
    });

    const apr = B(260, 255, 140, 54, 'APR 2025\nDesign v1', 'round', {
      stroke: '#4f5d75'
    });

    const sep = B(440, 130, 150, 60, 'SEP 2025\nDesign v2\nTypography pass', 'round', {
      stroke: '#2d3142'
    });

    const jan = B(630, 255, 150, 60, 'JAN 2026\nDesign v3\nComplexity budget', 'round', {
      stroke: '#2d3142'
    });

    const now = B(810, 125, 170, 65, 'APR 2026 · NOW\nSchematic skill\n42 diagram types', 'round', {
      stroke: '#c8102e',
      fill: 'rgba(200,16,46,0.08)',
      tc: '#c8102e'
    });

    const leg = LEG(80, 360, [
      ['#c8102e', 'Current launch · NOW (Focal)'],
      ['#2d3142', 'Major release'],
      ['#4f5d75', 'Iterative milestone']
    ]);

    return [
      ...hdr, feb, apr, sep, jan, now, leg,
      // Main chronological backbone axis
      L([60, 215], [990, 215], { stroke: '#2d3142', route: 'straight', h2: 'none', sw: 1.5 }),
      // Connector pins from milestones to axis
      L([150, 189], [150, 215], { stroke: '#4f5d75', route: 'straight', h2: 'none' }),
      L([330, 255], [330, 215], { stroke: '#4f5d75', route: 'straight', h2: 'none' }),
      L([515, 190], [515, 215], { stroke: '#2d3142', route: 'straight', h2: 'none' }),
      L([705, 255], [705, 215], { stroke: '#2d3142', route: 'straight', h2: 'none' }),
      L([895, 190], [895, 215], { stroke: '#c8102e', route: 'straight', h2: 'none', sw: 1.5 })
    ];
  },

  // 6. High-Level: End-to-end stack (Differentiated purely by shapes and vector icons)
  'High-Level'() {
    const hdr = HEADER('ARCHITECTURE · DIAGRAM DESIGN', 'High-level architecture · End-to-end stack');

    // 3 Architecture Tier Boundaries + Orchestration Layer
    const z1 = ZN(40, 110, 220, 230, 'DATA SOURCES & INGESTION');
    const z2 = ZN(290, 110, 260, 230, 'STORAGE & PLATFORM');
    const z3 = ZN(580, 110, 340, 230, 'TRANSFORMATION & ANALYSIS');
    const zBottom = ZN(40, 360, 880, 46, 'ORCHESTRATION & METADATA · APACHE AIRFLOW');

    // Components differentiated strictly by distinct shapes & icons (Unified editorial styling)
    const sources = B(60, 140, 180, 56, 'Data Sources\nCensus · Survey · APIs', 'client', {
      stroke: '#1f3a5f',
      fill: '#ffffff',
      tc: '#1a1a1a'
    });
    const nifi = B(60, 230, 180, 56, 'Apache NiFi\nIngestion pipeline', 'etl-box', {
      stroke: '#1f3a5f',
      fill: '#ffffff',
      tc: '#1a1a1a'
    });

    const minio = B(315, 140, 210, 58, 'MinIO Object Lake\nRaw storage bucket', 'storage', {
      stroke: '#1f3a5f',
      fill: '#ffffff',
      tc: '#1a1a1a'
    });
    const trino = B(315, 230, 210, 58, 'Trino Query Engine\nDistributed SQL cluster', 'cyl', {
      stroke: '#1f3a5f',
      fill: '#ffffff',
      tc: '#1a1a1a'
    });

    const dbt = B(610, 140, 180, 56, 'dbt Core\nModels & transformations', 'service-box', {
      stroke: '#1f3a5f',
      fill: '#ffffff',
      tc: '#1a1a1a'
    });
    const superset = B(610, 230, 180, 56, 'Apache Superset\nDashboards & reporting', 'cloudwatch-box', {
      stroke: '#1f3a5f',
      fill: '#ffffff',
      tc: '#1a1a1a'
    });

    return [
      ...hdr, z1, z2, z3, zBottom, sources, nifi, minio, trino, dbt, superset,
      L(sources, nifi, { stroke: '#1f3a5f', label: 'poll / stream' }),
      L(nifi, minio, { stroke: '#1f3a5f', label: 'write parquet' }),
      L(minio, trino, { stroke: '#1f3a5f', label: 'read raw' }),
      L(trino, dbt, { stroke: '#1f3a5f', label: 'execute SQL', sw: 1.4 }),
      L(dbt, superset, { stroke: '#1f3a5f', label: 'query views' })
    ];
  },

  // 7. Process: Order fulfillment across four teams
  Process() {
    const hdr = HEADER('PROCESS · DIAGRAM DESIGN', 'Order fulfillment across four teams');

    // Horizontal Swimlanes for departments
    const customerLane = ZN(40, 115, 920, 64, 'CUSTOMER');
    const supportLane = ZN(40, 187, 920, 64, 'SUPPORT');
    const warehouseLane = ZN(40, 259, 920, 64, 'WAREHOUSE');
    const financeLane = ZN(40, 331, 920, 64, 'FINANCE');

    // Step nodes (matching Process Step pills in sidebar)
    const s1 = B(140, 123, 130, 48, '1. Place Order\nCheckout flow', 'round', {
      stroke: '#1a1a1a',
      fill: '#ffffff'
    });

    const s2 = B(300, 195, 130, 48, '2. Verify Order\nFraud & address', 'round', {
      stroke: '#1a1a1a',
      fill: '#ffffff'
    });

    const s3 = B(460, 267, 140, 48, '3. Allocate & Pick\nStock reserved', 'round', {
      stroke: '#c8102e',
      fill: 'rgba(200,16,46,0.08)',
      tc: '#c8102e'
    });

    const s4 = B(630, 267, 130, 48, '4. Pack & Ship\nTracking issued', 'round', {
      stroke: '#1a1a1a',
      fill: '#ffffff'
    });

    const s5 = B(790, 339, 130, 48, '5. Close Invoice\nLedger booked', 'round', {
      stroke: '#1a1a1a',
      fill: '#ffffff'
    });

    return [
      ...hdr, customerLane, supportLane, warehouseLane, financeLane, s1, s2, s3, s4, s5,
      L(s1, s2, { stroke: '#1a1a1a' }),
      L(s2, s3, { stroke: '#c8102e', sw: 1.4 }),
      L(s3, s4, { stroke: '#c8102e', sw: 1.4 }),
      L(s4, s5, { stroke: '#1a1a1a' })
    ];
  },

  // 8. Database schema: Commerce schema · public + billing
  'Database schema'() {
    const hdr = HEADER('DATABASE SCHEMA · DIAGRAM DESIGN', 'Commerce schema · public + billing');

    const billingZone = ZN(690, 245, 260, 175, 'BILLING SCHEMA');

    const customers = TB(40, 110, 220, 'public.customers [TABLE]\nid | uuid | PK\nemail | text | UQ\ncreated_at | timestamptz', {
      stroke: '#2d3142'
    });

    const orders = TB(350, 110, 240, 'public.orders [TABLE]\nid | uuid | PK\ncustomer_id | uuid | FK\nstatus | text\ntotal | numeric(12,2)\nplaced_at | timestamptz', {
      stroke: '#2d3142'
    });

    const products = TB(700, 110, 240, 'public.products [TABLE]\nid | uuid | PK\nsku | text | UQ\nname | text\nprice | numeric(12,2)', {
      stroke: '#2d3142'
    });

    const orderItems = TB(350, 275, 240, 'public.order_items [TABLE]\nid | uuid | PK\norder_id | uuid | FK\nproduct_id | uuid | FK\nqty | integer\nunit_price | numeric(12,2)', {
      stroke: '#c8102e',
      fill: 'rgba(200,16,46,0.08)'
    });

    const invoices = TB(710, 275, 220, 'billing.invoices [TABLE]\nid | uuid | PK\norder_id | uuid | FK\nissued_at | timestamptz', {
      stroke: '#4f5d75'
    });

    const leg = LEG(40, 460, [
      ['#c8102e', 'Focal table (CASCADE delete)'],
      ['#2d3142', 'Public commerce table'],
      ['#4f5d75', 'Billing domain table']
    ]);

    return [
      ...hdr, billingZone, customers, orders, products, orderItems, invoices, leg,
      L(orders, customers, { stroke: '#4f5d75', h1: 'bar', h2: 'crow', label: 'FK (RESTRICT)' }),
      L(orderItems, orders, { stroke: '#c8102e', h1: 'bar', h2: 'crow', label: 'FK (CASCADE)', sw: 1.5 }),
      L(orderItems, products, { stroke: '#4f5d75', h1: 'bar', h2: 'crow', label: 'FK (RESTRICT)' }),
      L(invoices, orders, { stroke: '#4f5d75', h1: 'bar', h2: 'crow', label: 'FK (RESTRICT)' })
    ];
  }
};
