/**
 * cloud-icons.js - Comprehensive Vector SVG Icons for AWS, Azure, and Generic Architecture Components
 */

export const CLOUD_ICONS = {
  // ==========================================
  // AWS COMPUTE
  // ==========================================
  'aws-ec2': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <rect x="${cx - 7}" y="${cy - 7}" width="14" height="14" rx="2" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <line x1="${cx - 4}" y1="${cy - 9}" x2="${cx - 4}" y2="${cy - 7}" stroke="${stroke}" stroke-width="1"/>
      <line x1="${cx + 4}" y1="${cy - 9}" x2="${cx + 4}" y2="${cy - 7}" stroke="${stroke}" stroke-width="1"/>
      <line x1="${cx - 4}" y1="${cy + 7}" x2="${cx - 4}" y2="${cy + 9}" stroke="${stroke}" stroke-width="1"/>
      <line x1="${cx + 4}" y1="${cy + 7}" x2="${cx + 4}" y2="${cy + 9}" stroke="${stroke}" stroke-width="1"/>
      <line x1="${cx - 9}" y1="${cy - 4}" x2="${cx - 7}" y2="${cy - 4}" stroke="${stroke}" stroke-width="1"/>
      <line x1="${cx - 9}" y1="${cy + 4}" x2="${cx - 7}" y2="${cy + 4}" stroke="${stroke}" stroke-width="1"/>
      <line x1="${cx + 7}" y1="${cy - 4}" x2="${cx + 9}" y2="${cy - 4}" stroke="${stroke}" stroke-width="1"/>
      <line x1="${cx + 7}" y1="${cy + 4}" x2="${cx + 9}" y2="${cy + 4}" stroke="${stroke}" stroke-width="1"/>
      <text x="${cx}" y="${cy + 2.5}" font-size="6.5" font-weight="700" fill="${stroke}" text-anchor="middle" font-family="system-ui">EC2</text>
    `;
  },

  'aws-lambda': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <circle cx="${cx}" cy="${cy}" r="8" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <text x="${cx}" y="${cy + 3.5}" font-size="10.5" font-weight="700" fill="${stroke}" text-anchor="middle" font-family="system-ui">λ</text>
    `;
  },

  'aws-ecs': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <polygon points="${cx},${cy - 8} ${cx + 7},${cy - 4} ${cx + 7},${cy + 4} ${cx},${cy + 8} ${cx - 7},${cy + 4} ${cx - 7},${cy - 4}" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <line x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy + 8}" stroke="${stroke}" stroke-width="1"/>
      <line x1="${cx}" y1="${cy}" x2="${cx + 7}" y2="${cy - 4}" stroke="${stroke}" stroke-width="1"/>
      <line x1="${cx}" y1="${cy}" x2="${cx - 7}" y2="${cy - 4}" stroke="${stroke}" stroke-width="1"/>
    `;
  },

  'aws-eks': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <circle cx="${cx}" cy="${cy}" r="7.5" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <circle cx="${cx}" cy="${cy}" r="2.2" fill="${stroke}"/>
      <line x1="${cx}" y1="${cy - 7.5}" x2="${cx}" y2="${cy + 7.5}" stroke="${stroke}" stroke-width="1.1"/>
      <line x1="${cx - 6.5}" y1="${cy - 3.7}" x2="${cx + 6.5}" y2="${cy + 3.7}" stroke="${stroke}" stroke-width="1.1"/>
      <line x1="${cx - 6.5}" y1="${cy + 3.7}" x2="${cx + 6.5}" y2="${cy - 3.7}" stroke="${stroke}" stroke-width="1.1"/>
    `;
  },

  'aws-fargate': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <polygon points="${cx},${cy - 8} ${cx + 7},${cy - 4} ${cx + 7},${cy + 4} ${cx},${cy + 8} ${cx - 7},${cy + 4} ${cx - 7},${cy - 4}" fill="none" stroke="${stroke}" stroke-width="1.1" stroke-dasharray="2.5 1.5"/>
      <path d="M${cx + 1},${cy - 5} l-3.5,5.5 h3.5 l-2,5.5 5.5,-7 h-3.5 z" fill="${stroke}"/>
    `;
  },

  'aws-apprunner': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <circle cx="${cx}" cy="${cy}" r="7.5" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <path d="M${cx - 4},${cy + 3} a5,5 0 0 1 8,-3" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <polygon points="${cx + 4},${cy - 2} ${cx + 4},${cy + 2} ${cx},${cy}" fill="${stroke}"/>
    `;
  },

  'aws-beanstalk': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <path d="M${cx},${cy + 7} v-9 a4,4 0 0 1 4,-4 m-4,4 a4,4 0 0 0 -4,-4" fill="none" stroke="${stroke}" stroke-width="1.3" stroke-linecap="round"/>
      <circle cx="${cx + 4}" cy="${cy - 6}" r="1.5" fill="${stroke}"/>
      <circle cx="${cx - 4}" cy="${cy - 6}" r="1.5" fill="${stroke}"/>
    `;
  },

  // ==========================================
  // AWS STORAGE
  // ==========================================
  'aws-s3': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <path d="M${cx - 6},${cy - 5} h12 l-1.5,11 a2,2 0 0 1 -2,1.5 h-5 a2,2 0 0 1 -2,-1.5 z" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <ellipse cx="${cx}" cy="${cy - 5}" rx="6" ry="2" fill="none" stroke="${stroke}" stroke-width="1.1"/>
      <line x1="${cx - 4}" y1="${cy}" x2="${cx + 4}" y2="${cy}" stroke="${stroke}" stroke-width="0.9"/>
    `;
  },

  'aws-ebs': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <rect x="${cx - 7}" y="${cy - 7}" width="14" height="4" rx="1" fill="none" stroke="${stroke}" stroke-width="1.1"/>
      <rect x="${cx - 7}" y="${cy - 1.5}" width="14" height="4" rx="1" fill="none" stroke="${stroke}" stroke-width="1.1"/>
      <rect x="${cx - 7}" y="${cy + 4}" width="14" height="4" rx="1" fill="none" stroke="${stroke}" stroke-width="1.1"/>
      <circle cx="${cx - 4}" cy="${cy - 5}" r="0.8" fill="${stroke}"/>
      <circle cx="${cx - 4}" cy="${cy + 0.5}" r="0.8" fill="${stroke}"/>
      <circle cx="${cx - 4}" cy="${cy + 6}" r="0.8" fill="${stroke}"/>
    `;
  },

  'aws-efs': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <path d="M${cx - 7},${cy - 6} h5 l2,2 h6 a1.5,1.5 0 0 1 1.5,1.5 v8 a1.5,1.5 0 0 1 -1.5,1.5 h-13 a1.5,1.5 0 0 1 -1.5,-1.5 v-10 a1.5,1.5 0 0 1 1.5,-1.5 z" fill="none" stroke="${stroke}" stroke-width="1.1"/>
      <line x1="${cx - 4}" y1="${cy + 1}" x2="${cx + 4}" y2="${cy + 1}" stroke="${stroke}" stroke-width="0.9"/>
      <line x1="${cx - 4}" y1="${cy + 4}" x2="${cx + 1}" y2="${cy + 4}" stroke="${stroke}" stroke-width="0.9"/>
    `;
  },

  'aws-glacier': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <polygon points="${cx},${cy - 8} ${cx + 7},${cy + 4} ${cx + 3},${cy + 7} ${cx - 3},${cy + 7} ${cx - 7},${cy + 4}" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <line x1="${cx - 7}" y1="${cy - 1}" x2="${cx + 7}" y2="${cy - 1}" stroke="${stroke}" stroke-width="1" stroke-dasharray="2 1"/>
      <line x1="${cx}" y1="${cy - 8}" x2="${cx}" y2="${cy + 7}" stroke="${stroke}" stroke-width="0.9"/>
    `;
  },

  'aws-fsx': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <rect x="${cx - 7}" y="${cy - 6}" width="14" height="12" rx="2" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <path d="M${cx - 4},${cy - 3} l8,6 M${cx + 4},${cy - 3} l-8,6" stroke="${stroke}" stroke-width="1.2" stroke-linecap="round"/>
    `;
  },

  // ==========================================
  // AWS DATABASE
  // ==========================================
  'aws-rds': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <ellipse cx="${cx}" cy="${cy - 5}" rx="6.5" ry="2.2" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <path d="M${cx - 6.5},${cy - 5} v10 c0,1.5 3,2.2 6.5,2.2 s6.5,-0.7 6.5,-2.2 v-10" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <path d="M${cx - 6.5},${cy} c0,1.5 3,2.2 6.5,2.2 s6.5,-0.7 6.5,-2.2" fill="none" stroke="${stroke}" stroke-width="1"/>
    `;
  },

  'aws-aurora': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <ellipse cx="${cx - 2}" cy="${cy - 4}" rx="5.5" ry="2" fill="none" stroke="${stroke}" stroke-width="1.1"/>
      <path d="M${cx - 7.5},${cy - 4} v8 c0,1.2 2.5,2 5.5,2 s5.5,-0.8 5.5,-2 v-8" fill="none" stroke="${stroke}" stroke-width="1.1"/>
      <path d="M${cx + 5},${cy - 6} l-3,5 h3.5 l-2,5.5 5,-6.5 h-3.5 z" fill="${stroke}"/>
    `;
  },

  'aws-dynamodb': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <ellipse cx="${cx}" cy="${cy - 5.5}" rx="7" ry="2.2" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <path d="M${cx - 7},${cy - 5.5} v11 c0,1.4 3.2,2.2 7,2.2 s7,-0.8 7,-2.2 v-11" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <path d="M${cx + 1},${cy - 3} l-3,4.5 h3 l-1.5,4.5 4.5,-5.5 h-3 z" fill="${stroke}"/>
    `;
  },

  'aws-elasticache': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <polygon points="${cx},${cy - 8} ${cx + 7},${cy} ${cx},${cy + 8} ${cx - 7},${cy}" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <path d="M${cx + 1},${cy - 5} l-3,4 h3 l-1.5,4 4,-5 h-2.5 z" fill="${stroke}"/>
    `;
  },

  'aws-documentdb': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <rect x="${cx - 6}" y="${cy - 7}" width="12" height="14" rx="2" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <path d="M${cx - 3},${cy - 3} c-1.5,0 -1.5,1.5 -1.5,2 s0,2 1.5,2 M${cx + 3},${cy - 3} c1.5,0 1.5,1.5 1.5,2 s0,2 -1.5,2" fill="none" stroke="${stroke}" stroke-width="1.2"/>
    `;
  },

  'aws-redshift': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <rect x="${cx - 7}" y="${cy - 7}" width="6" height="6" rx="1" fill="${stroke}" fill-opacity="0.2" stroke="${stroke}" stroke-width="1"/>
      <rect x="${cx + 1}" y="${cy - 7}" width="6" height="6" rx="1" fill="${stroke}" fill-opacity="0.2" stroke="${stroke}" stroke-width="1"/>
      <rect x="${cx - 7}" y="${cy + 1}" width="6" height="6" rx="1" fill="${stroke}" fill-opacity="0.2" stroke="${stroke}" stroke-width="1"/>
      <rect x="${cx + 1}" y="${cy + 1}" width="6" height="6" rx="1" fill="${stroke}" fill-opacity="0.2" stroke="${stroke}" stroke-width="1"/>
    `;
  },

  // ==========================================
  // AWS NETWORKING
  // ==========================================
  'aws-vpc': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <rect x="${cx - 7}" y="${cy - 6}" width="14" height="12" rx="2" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <line x1="${cx - 7}" y1="${cy}" x2="${cx + 7}" y2="${cy}" stroke="${stroke}" stroke-width="0.8" stroke-dasharray="2 1"/>
      <circle cx="${cx - 3}" cy="${cy - 3}" r="1.2" fill="${stroke}"/>
      <circle cx="${cx + 3}" cy="${cy - 3}" r="1.2" fill="${stroke}"/>
      <circle cx="${cx}" cy="${cy + 3}" r="1.2" fill="${stroke}"/>
    `;
  },

  'aws-subnet': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <rect x="${cx - 7}" y="${cy - 7}" width="14" height="14" rx="2" fill="none" stroke="${stroke}" stroke-width="1.1" stroke-dasharray="3 2"/>
      <circle cx="${cx - 3}" cy="${cy - 3}" r="1.5" fill="${stroke}"/>
      <circle cx="${cx + 3}" cy="${cy + 3}" r="1.5" fill="${stroke}"/>
    `;
  },

  'aws-igw': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <rect x="${cx - 7}" y="${cy - 6}" width="14" height="12" rx="1.5" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <line x1="${cx - 3}" y1="${cy - 6}" x2="${cx - 3}" y2="${cy + 6}" stroke="${stroke}" stroke-width="1"/>
      <line x1="${cx + 3}" y1="${cy - 6}" x2="${cx + 3}" y2="${cy + 6}" stroke="${stroke}" stroke-width="1"/>
      <path d="M${cx - 5},${cy} h10 M${cx + 3},${cy - 2} l2,2 -2,2 M${cx - 3},${cy + 2} l-2,-2 2,-2" stroke="${stroke}" stroke-width="1" stroke-linecap="round"/>
    `;
  },

  'aws-nat': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <circle cx="${cx - 4.5}" cy="${cy}" r="3" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <circle cx="${cx + 4.5}" cy="${cy}" r="3" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <path d="M${cx - 2},${cy - 2} h4 M${cx},${cy - 4} l2,2 -2,2" stroke="${stroke}" stroke-width="1" stroke-linecap="round"/>
      <path d="M${cx + 2},${cy + 2} h-4 M${cx},${cy + 4} l-2,-2 2,-2" stroke="${stroke}" stroke-width="1" stroke-linecap="round"/>
    `;
  },

  'aws-transit-gw': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <circle cx="${cx}" cy="${cy}" r="3.5" fill="${stroke}"/>
      <line x1="${cx}" y1="${cy - 8}" x2="${cx}" y2="${cy - 3.5}" stroke="${stroke}" stroke-width="1.2"/>
      <line x1="${cx}" y1="${cy + 8}" x2="${cx}" y2="${cy + 3.5}" stroke="${stroke}" stroke-width="1.2"/>
      <line x1="${cx - 8}" y1="${cy}" x2="${cx - 3.5}" y2="${cy}" stroke="${stroke}" stroke-width="1.2"/>
      <line x1="${cx + 8}" y1="${cy}" x2="${cx + 3.5}" y2="${cy}" stroke="${stroke}" stroke-width="1.2"/>
    `;
  },

  'aws-route53': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <circle cx="${cx}" cy="${cy}" r="7" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <polygon points="${cx},${cy - 5} ${cx + 3},${cy} ${cx},${cy + 5} ${cx - 3},${cy}" fill="${stroke}"/>
    `;
  },

  'aws-cloudfront': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <circle cx="${cx}" cy="${cy}" r="7.5" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <ellipse cx="${cx}" cy="${cy}" rx="3.5" ry="7.5" fill="none" stroke="${stroke}" stroke-width="0.9"/>
      <line x1="${cx - 7.5}" y1="${cy}" x2="${cx + 7.5}" y2="${cy}" stroke="${stroke}" stroke-width="0.9"/>
    `;
  },

  'aws-alb': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <circle cx="${cx - 5}" cy="${cy}" r="2" fill="${stroke}"/>
      <circle cx="${cx + 5}" cy="${cy - 5}" r="2" fill="${stroke}"/>
      <circle cx="${cx + 5}" cy="${cy + 5}" r="2" fill="${stroke}"/>
      <path d="M${cx - 3},${cy} h3 q3,0 3,-3 h1 M${cx},${cy} q3,0 3,3 h1" fill="none" stroke="${stroke}" stroke-width="1.1"/>
    `;
  },

  'aws-direct-connect': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <line x1="${cx - 7}" y1="${cy}" x2="${cx + 7}" y2="${cy}" stroke="${stroke}" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="${cx - 4}" y1="${cy - 4}" x2="${cx - 4}" y2="${cy + 4}" stroke="${stroke}" stroke-width="1.2"/>
      <line x1="${cx + 4}" y1="${cy - 4}" x2="${cx + 4}" y2="${cy + 4}" stroke="${stroke}" stroke-width="1.2"/>
    `;
  },

  'aws-vpn': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <rect x="${cx - 5}" y="${cy - 2}" width="10" height="8" rx="1.5" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <path d="M${cx - 3},${cy - 2} v-3 a3,3 0 0 1 6,0 v3" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <circle cx="${cx}" cy="${cy + 2}" r="1" fill="${stroke}"/>
    `;
  },

  'aws-privatelink': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <circle cx="${cx}" cy="${cy}" r="6.5" fill="none" stroke="${stroke}" stroke-width="1.2" stroke-dasharray="3 2"/>
      <circle cx="${cx}" cy="${cy}" r="3" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <circle cx="${cx}" cy="${cy}" r="1" fill="${stroke}"/>
    `;
  },

  'aws-firewall': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <rect x="${cx - 7}" y="${cy - 6}" width="14" height="12" rx="1" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <line x1="${cx - 7}" y1="${cy - 2}" x2="${cx + 7}" y2="${cy - 2}" stroke="${stroke}" stroke-width="0.8"/>
      <line x1="${cx - 7}" y1="${cy + 2}" x2="${cx + 7}" y2="${cy + 2}" stroke="${stroke}" stroke-width="0.8"/>
      <line x1="${cx}" y1="${cy - 6}" x2="${cx}" y2="${cy - 2}" stroke="${stroke}" stroke-width="0.8"/>
      <line x1="${cx - 3}" y1="${cy - 2}" x2="${cx - 3}" y2="${cy + 2}" stroke="${stroke}" stroke-width="0.8"/>
      <line x1="${cx + 3}" y1="${cy - 2}" x2="${cx + 3}" y2="${cy + 2}" stroke="${stroke}" stroke-width="0.8"/>
    `;
  },

  // ==========================================
  // AWS SECURITY & IDENTITY
  // ==========================================
  'aws-iam': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <circle cx="${cx}" cy="${cy - 3}" r="3" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <path d="M${cx - 6},${cy + 7} c0,-3.5 3,-5 6,-5 s6,1.5 6,5" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <circle cx="${cx + 4}" cy="${cy + 4}" r="1" fill="${stroke}"/>
    `;
  },

  'aws-cognito': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <circle cx="${cx - 3}" cy="${cy - 2}" r="2.5" fill="none" stroke="${stroke}" stroke-width="1"/>
      <circle cx="${cx + 4}" cy="${cy - 2}" r="2" fill="none" stroke="${stroke}" stroke-width="1"/>
      <path d="M${cx - 7},${cy + 6} c0,-2.5 2,-3.5 4,-3.5 s4,1 4,3.5" fill="none" stroke="${stroke}" stroke-width="1"/>
    `;
  },

  'aws-kms': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <circle cx="${cx - 3}" cy="${cy - 3}" r="3.5" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <path d="M${cx - 0.5},${cy - 0.5} l7,7 M${cx + 4},${cy + 4} l1.5,-1.5 M${cx + 6},${cy + 6} l1.5,-1.5" stroke="${stroke}" stroke-width="1.3" stroke-linecap="round"/>
    `;
  },

  'aws-secrets': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <circle cx="${cx}" cy="${cy}" r="6.5" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <circle cx="${cx}" cy="${cy}" r="2" fill="none" stroke="${stroke}" stroke-width="1"/>
      <line x1="${cx}" y1="${cy - 6.5}" x2="${cx}" y2="${cy - 4}" stroke="${stroke}" stroke-width="1.1"/>
      <line x1="${cx}" y1="${cy + 4}" x2="${cx}" y2="${cy + 6.5}" stroke="${stroke}" stroke-width="1.1"/>
    `;
  },

  'aws-acm': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <rect x="${cx - 6}" y="${cy - 7}" width="12" height="9" rx="1.5" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <circle cx="${cx}" cy="${cy + 4}" r="2" fill="none" stroke="${stroke}" stroke-width="1.1"/>
      <path d="M${cx - 1.5},${cy + 5.5} l-2,3 M${cx + 1.5},${cy + 5.5} l2,3" stroke="${stroke}" stroke-width="1"/>
    `;
  },

  'aws-waf': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <path d="M${cx - 6},${cy - 6} h12 l1.5,4 c0,4.5 -4.5,8 -7.5,9 c-3,-1 -7.5,-4.5 -7.5,-9 z" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <line x1="${cx - 4}" y1="${cy - 2}" x2="${cx + 4}" y2="${cy - 2}" stroke="${stroke}" stroke-width="1"/>
      <line x1="${cx - 4}" y1="${cy + 2}" x2="${cx + 4}" y2="${cy + 2}" stroke="${stroke}" stroke-width="1"/>
    `;
  },

  'aws-shield': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <path d="M${cx - 7},${cy - 6} h14 l1.5,4 c0,5 -5,9 -8.5,10 c-3.5,-1 -8.5,-5 -8.5,-10 z" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <path d="M${cx},${cy - 4} l-1.5,3.5 h2 l-1.5,3.5 3.5,-4 h-2 z" fill="${stroke}"/>
    `;
  },

  'aws-guardduty': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <circle cx="${cx}" cy="${cy}" r="7" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <circle cx="${cx}" cy="${cy}" r="3" fill="none" stroke="${stroke}" stroke-width="1"/>
      <circle cx="${cx}" cy="${cy}" r="1" fill="${stroke}"/>
      <line x1="${cx}" y1="${cy}" x2="${cx + 5}" y2="${cy - 5}" stroke="${stroke}" stroke-width="1.2" stroke-linecap="round"/>
    `;
  },

  'aws-security-hub': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <polygon points="${cx},${cy - 8} ${cx + 7},${cy - 4} ${cx + 7},${cy + 4} ${cx},${cy + 8} ${cx - 7},${cy + 4} ${cx - 7},${cy - 4}" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <circle cx="${cx}" cy="${cy}" r="2" fill="${stroke}"/>
    `;
  },

  // ==========================================
  // AWS INTEGRATION
  // ==========================================
  'aws-apigateway': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <path d="M${cx - 6},${cy} h12 M${cx + 2},${cy - 4} l4,4 -4,4" fill="none" stroke="${stroke}" stroke-width="1.3" stroke-linecap="round"/>
      <line x1="${cx - 6}" y1="${cy - 5}" x2="${cx - 6}" y2="${cy + 5}" stroke="${stroke}" stroke-width="1.3"/>
    `;
  },

  'aws-sqs': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <rect x="${cx - 7}" y="${cy - 4}" width="3.5" height="8" rx="1" fill="none" stroke="${stroke}" stroke-width="1"/>
      <rect x="${cx - 1.5}" y="${cy - 4}" width="3.5" height="8" rx="1" fill="none" stroke="${stroke}" stroke-width="1"/>
      <rect x="${cx + 4}" y="${cy - 4}" width="3.5" height="8" rx="1" fill="none" stroke="${stroke}" stroke-width="1"/>
    `;
  },

  'aws-sns': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <polygon points="${cx - 6},${cy - 2} ${cx - 1},${cy - 5} ${cx - 1},${cy + 5} ${cx - 6},${cy + 2}" fill="${stroke}"/>
      <path d="M${cx + 2},${cy - 3} a3,3 0 0 1 0,6 m2,-8 a5.5,5.5 0 0 1 0,10" fill="none" stroke="${stroke}" stroke-width="1.2" stroke-linecap="round"/>
    `;
  },

  'aws-eventbridge': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <circle cx="${cx - 4}" cy="${cy}" r="2.5" fill="${stroke}"/>
      <path d="M${cx},${cy - 4} a5,5 0 0 1 0,8 M${cx + 3},${cy - 7} a9,9 0 0 1 0,14" fill="none" stroke="${stroke}" stroke-width="1.2" stroke-linecap="round"/>
    `;
  },

  'aws-stepfunctions': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <circle cx="${cx - 5}" cy="${cy - 4}" r="2" fill="${stroke}"/>
      <circle cx="${cx + 5}" cy="${cy - 4}" r="2" fill="${stroke}"/>
      <circle cx="${cx}" cy="${cy + 5}" r="2" fill="${stroke}"/>
      <path d="M${cx - 5},${cy - 2} v3 h5 v2 M${cx + 5},${cy - 2} v3 h-5" fill="none" stroke="${stroke}" stroke-width="1.1"/>
    `;
  },

  'aws-amazonmq': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <rect x="${cx - 7}" y="${cy - 6}" width="14" height="12" rx="2" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <text x="${cx}" y="${cy + 2.5}" font-size="7" font-weight="700" fill="${stroke}" text-anchor="middle" font-family="system-ui">MQ</text>
    `;
  },

  'aws-kinesis': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <path d="M${cx - 6},${cy - 4} h6 l3,2 -3,2 h-6 l3,-2 z" fill="none" stroke="${stroke}" stroke-width="1.1"/>
      <path d="M${cx - 6},${cy + 2} h6 l3,2 -3,2 h-6 l3,-2 z" fill="none" stroke="${stroke}" stroke-width="1.1"/>
    `;
  },

  // ==========================================
  // AWS MONITORING
  // ==========================================
  'aws-cloudwatch': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <circle cx="${cx}" cy="${cy}" r="7.5" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <path d="M${cx - 6},${cy + 1} h2 l1.5,-4 l2,7 l2,-5 l1.5,2 h2" fill="none" stroke="${stroke}" stroke-width="1.1" stroke-linecap="round"/>
    `;
  },

  'aws-cloudtrail': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <ellipse cx="${cx - 2.5}" cy="${cy - 2}" rx="2" ry="3.5" fill="${stroke}"/>
      <ellipse cx="${cx + 2.5}" cy="${cy + 2}" rx="2" ry="3.5" fill="${stroke}"/>
    `;
  },

  'aws-config': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <circle cx="${cx}" cy="${cy}" r="7" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <path d="M${cx - 3},${cy} l2,2 4,-4" fill="none" stroke="${stroke}" stroke-width="1.3" stroke-linecap="round"/>
    `;
  },

  'aws-xray': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <circle cx="${cx - 4}" cy="${cy}" r="1.8" fill="${stroke}"/>
      <circle cx="${cx}" cy="${cy - 4}" r="1.8" fill="${stroke}"/>
      <circle cx="${cx}" cy="${cy + 4}" r="1.8" fill="${stroke}"/>
      <circle cx="${cx + 4}" cy="${cy}" r="1.8" fill="${stroke}"/>
      <line x1="${cx - 4}" y1="${cy}" x2="${cx}" y2="${cy - 4}" stroke="${stroke}" stroke-width="1"/>
      <line x1="${cx - 4}" y1="${cy}" x2="${cx}" y2="${cy + 4}" stroke="${stroke}" stroke-width="1"/>
      <line x1="${cx}" y1="${cy - 4}" x2="${cx + 4}" y2="${cy}" stroke="${stroke}" stroke-width="1"/>
      <line x1="${cx}" y1="${cy + 4}" x2="${cx + 4}" y2="${cy}" stroke="${stroke}" stroke-width="1"/>
    `;
  },

  'aws-ssm': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <line x1="${cx - 6}" y1="${cy - 3}" x2="${cx + 6}" y2="${cy - 3}" stroke="${stroke}" stroke-width="1.2"/>
      <line x1="${cx - 6}" y1="${cy + 3}" x2="${cx + 6}" y2="${cy + 3}" stroke="${stroke}" stroke-width="1.2"/>
      <circle cx="${cx - 2}" cy="${cy - 3}" r="2" fill="${stroke}"/>
      <circle cx="${cx + 3}" cy="${cy + 3}" r="2" fill="${stroke}"/>
    `;
  },

  // ==========================================
  // AWS DEVOPS
  // ==========================================
  'aws-ecr': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <rect x="${cx - 7}" y="${cy - 6}" width="14" height="12" rx="2" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <circle cx="${cx - 3}" cy="${cy}" r="1.5" fill="${stroke}"/>
      <circle cx="${cx + 3}" cy="${cy}" r="1.5" fill="${stroke}"/>
      <line x1="${cx - 7}" y1="${cy - 2}" x2="${cx + 7}" y2="${cy - 2}" stroke="${stroke}" stroke-width="0.8"/>
    `;
  },

  'aws-codebuild': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <polygon points="${cx - 5},${cy - 6} ${cx + 5},${cy - 6} ${cx + 5},${cy - 2} ${cx + 2},${cy - 2} ${cx + 2},${cy + 7} ${cx - 2},${cy + 7} ${cx - 2},${cy - 2} ${cx - 5},${cy - 2}" fill="none" stroke="${stroke}" stroke-width="1.2"/>
    `;
  },

  'aws-codepipeline': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <circle cx="${cx - 5}" cy="${cy}" r="2.5" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <circle cx="${cx + 5}" cy="${cy}" r="2.5" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <path d="M${cx - 5},${cy - 2.5} a5,5 0 0 1 10,0" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <path d="M${cx + 5},${cy + 2.5} a5,5 0 0 1 -10,0" fill="none" stroke="${stroke}" stroke-width="1.2"/>
    `;
  },

  'aws-codedeploy': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <polygon points="${cx},${cy - 8} ${cx + 6},${cy + 2} ${cx + 3},${cy + 2} ${cx + 3},${cy + 7} ${cx - 3},${cy + 7} ${cx - 3},${cy + 2} ${cx - 6},${cy + 2}" fill="none" stroke="${stroke}" stroke-width="1.2"/>
    `;
  },

  'aws-cloudformation': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <polygon points="${cx},${cy - 7} ${cx + 6},${cy - 3} ${cx + 6},${cy + 4} ${cx},${cy + 8} ${cx - 6},${cy + 4} ${cx - 6},${cy - 3}" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <circle cx="${cx}" cy="${cy}" r="1.5" fill="${stroke}"/>
    `;
  },

  // ==========================================
  // AWS AI / ML & ANALYTICS
  // ==========================================
  'aws-bedrock': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <path d="M${cx},${cy - 7} Q${cx},${cy} ${cx + 7},${cy} Q${cx},${cy} ${cx},${cy + 7} Q${cx},${cy} ${cx - 7},${cy} Q${cx},${cy} ${cx},${cy - 7}" fill="${stroke}"/>
      <circle cx="${cx + 5}" cy="${cy - 5}" r="1" fill="${stroke}"/>
    `;
  },

  'aws-bedrock-agents': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <circle cx="${cx}" cy="${cy}" r="6.5" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <circle cx="${cx - 2.5}" cy="${cy - 1.5}" r="1" fill="${stroke}"/>
      <circle cx="${cx + 2.5}" cy="${cy - 1.5}" r="1" fill="${stroke}"/>
      <path d="M${cx - 3},${cy + 2.5} q3,2 6,0" fill="none" stroke="${stroke}" stroke-width="1"/>
    `;
  },

  'aws-knowledge-bases': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <path d="M${cx - 6},${cy - 5} h5 a2,2 0 0 1 2,2 v8 a2,2 0 0 0 -2,-2 h-5 z" fill="none" stroke="${stroke}" stroke-width="1.1"/>
      <path d="M${cx + 6},${cy - 5} h-5 a2,2 0 0 0 -2,2 v8 a2,2 0 0 1 2,-2 h5 z" fill="none" stroke="${stroke}" stroke-width="1.1"/>
    `;
  },

  'aws-sagemaker': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <circle cx="${cx}" cy="${cy}" r="7" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <polygon points="${cx},${cy - 5} ${cx + 4},${cy} ${cx},${cy + 5} ${cx - 4},${cy}" fill="${stroke}" fill-opacity="0.2" stroke="${stroke}" stroke-width="1"/>
    `;
  },

  'aws-opensearch': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <circle cx="${cx - 2}" cy="${cy - 2}" r="5" fill="none" stroke="${stroke}" stroke-width="1.3"/>
      <line x1="${cx + 2}" y1="${cy + 2}" x2="${cx + 7}" y2="${cy + 7}" stroke="${stroke}" stroke-width="1.5" stroke-linecap="round"/>
    `;
  },

  'aws-glue': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <polygon points="${cx - 6},${cy - 6} ${cx + 6},${cy - 6} ${cx + 2},${cy} ${cx + 2},${cy + 6} ${cx - 2},${cy + 4} ${cx - 2},${cy}" fill="none" stroke="${stroke}" stroke-width="1.2" stroke-linejoin="round"/>
    `;
  },

  'aws-athena': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <circle cx="${cx}" cy="${cy}" r="7" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <path d="M${cx - 4},${cy + 4} l4,-8 4,8 M${cx - 2},${cy + 1} h4" stroke="${stroke}" stroke-width="1.2"/>
    `;
  },

  'aws-emr': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <circle cx="${cx - 4}" cy="${cy - 3}" r="2" fill="${stroke}"/>
      <circle cx="${cx + 4}" cy="${cy - 3}" r="2" fill="${stroke}"/>
      <circle cx="${cx}" cy="${cy + 4}" r="2" fill="${stroke}"/>
      <line x1="${cx - 4}" y1="${cy - 3}" x2="${cx + 4}" y2="${cy - 3}" stroke="${stroke}" stroke-width="1"/>
      <line x1="${cx - 4}" y1="${cy - 3}" x2="${cx}" y2="${cy + 4}" stroke="${stroke}" stroke-width="1"/>
      <line x1="${cx + 4}" y1="${cy - 3}" x2="${cx}" y2="${cy + 4}" stroke="${stroke}" stroke-width="1"/>
    `;
  },

  'aws-quicksight': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <rect x="${cx - 6}" y="${cy}" width="3" height="6" fill="${stroke}"/>
      <rect x="${cx - 1.5}" y="${cy - 4}" width="3" height="10" fill="${stroke}"/>
      <rect x="${cx + 3}" y="${cy - 7}" width="3" height="13" fill="${stroke}"/>
    `;
  },

  'aws-lakeformation': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <path d="M${cx - 7},${cy - 3} q3.5,-2 7,0 q3.5,2 7,0 M${cx - 7},${cy + 2} q3.5,-2 7,0 q3.5,2 7,0" fill="none" stroke="${stroke}" stroke-width="1.3" stroke-linecap="round"/>
    `;
  },

  // ==========================================
  // AWS HYBRID & IOT
  // ==========================================
  'aws-outposts': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <rect x="${cx - 6}" y="${cy - 7}" width="12" height="14" rx="1.5" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <line x1="${cx - 6}" y1="${cy - 2}" x2="${cx + 6}" y2="${cy - 2}" stroke="${stroke}" stroke-width="0.8"/>
      <line x1="${cx - 6}" y1="${cy + 3}" x2="${cx + 6}" y2="${cy + 3}" stroke="${stroke}" stroke-width="0.8"/>
      <circle cx="${cx + 3}" cy="${cy - 4.5}" r="0.8" fill="${stroke}"/>
      <circle cx="${cx + 3}" cy="${cy + 0.5}" r="0.8" fill="${stroke}"/>
    `;
  },

  'aws-dms': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <ellipse cx="${cx - 3}" cy="${cy}" rx="4" ry="5" fill="none" stroke="${stroke}" stroke-width="1.1"/>
      <path d="M${cx + 1},${cy} h5 m-2.5,-2.5 l2.5,2.5 -2.5,2.5" stroke="${stroke}" stroke-width="1.2" stroke-linecap="round"/>
    `;
  },

  'aws-iot-core': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <circle cx="${cx}" cy="${cy}" r="2" fill="${stroke}"/>
      <circle cx="${cx}" cy="${cy}" r="5" fill="none" stroke="${stroke}" stroke-width="1"/>
      <path d="M${cx - 7},${cy - 5} a8.5,8.5 0 0 1 14,0 M${cx - 7},${cy + 5} a8.5,8.5 0 0 0 14,0" fill="none" stroke="${stroke}" stroke-width="1.1" stroke-linecap="round"/>
    `;
  },

  'aws-greengrass': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <polygon points="${cx},${cy - 7} ${cx + 6},${cy - 3} ${cx + 6},${cy + 4} ${cx},${cy + 8} ${cx - 6},${cy + 4} ${cx - 6},${cy - 3}" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <circle cx="${cx}" cy="${cy}" r="2" fill="${stroke}"/>
    `;
  },

  // ==========================================
  // AZURE COMPUTE
  // ==========================================
  'azure-vm': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <rect x="${cx - 7}" y="${cy - 6}" width="14" height="10" rx="1.5" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <line x1="${cx - 3}" y1="${cy + 6}" x2="${cx + 3}" y2="${cy + 6}" stroke="${stroke}" stroke-width="1.2"/>
      <line x1="${cx}" y1="${cy + 4}" x2="${cx}" y2="${cy + 6}" stroke="${stroke}" stroke-width="1.2"/>
      <text x="${cx}" y="${cy + 1.5}" font-size="6.5" font-weight="700" fill="${stroke}" text-anchor="middle" font-family="system-ui">VM</text>
    `;
  },

  'azure-vmss': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <rect x="${cx - 5}" y="${cy - 7}" width="11" height="7" rx="1" fill="none" stroke="${stroke}" stroke-width="1" opacity="0.6"/>
      <rect x="${cx - 7}" y="${cy - 3}" width="14" height="9" rx="1.5" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <line x1="${cx - 4}" y1="${cy + 2}" x2="${cx + 4}" y2="${cy + 2}" stroke="${stroke}" stroke-width="0.8"/>
    `;
  },

  'azure-functions': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <text x="${cx - 3}" y="${cy + 4}" font-size="10.5" font-weight="700" font-style="italic" fill="${stroke}" text-anchor="middle" font-family="system-ui">fx</text>
      <path d="M${cx + 4},${cy - 5} l-2.5,4.5 h2.5 l-1.5,4.5 4,-5.5 h-2.5 z" fill="${stroke}"/>
    `;
  },

  'azure-appservice': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <rect x="${cx - 7}" y="${cy - 6}" width="14" height="11" rx="1.5" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <line x1="${cx - 7}" y1="${cy - 2}" x2="${cx + 7}" y2="${cy - 2}" stroke="${stroke}" stroke-width="0.8"/>
      <circle cx="${cx - 4}" cy="${cy - 4}" r="0.8" fill="${stroke}"/>
      <circle cx="${cx - 1.5}" cy="${cy - 4}" r="0.8" fill="${stroke}"/>
      <path d="M${cx - 3},${cy + 2} a3,3 0 0 1 6,0" fill="none" stroke="${stroke}" stroke-width="1"/>
    `;
  },

  'azure-aks': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <polygon points="${cx},${cy - 7} ${cx + 6},${cy - 3} ${cx + 6},${cy + 4} ${cx},${cy + 8} ${cx - 6},${cy + 4} ${cx - 6},${cy - 3}" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <circle cx="${cx}" cy="${cy}" r="2" fill="${stroke}"/>
      <line x1="${cx}" y1="${cy - 7}" x2="${cx}" y2="${cy - 2}" stroke="${stroke}" stroke-width="1"/>
      <line x1="${cx + 6}" y1="${cy + 4}" x2="${cx + 2}" y2="${cy + 1}" stroke="${stroke}" stroke-width="1"/>
      <line x1="${cx - 6}" y1="${cy + 4}" x2="${cx - 2}" y2="${cy + 1}" stroke="${stroke}" stroke-width="1"/>
    `;
  },

  'azure-container-apps': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <rect x="${cx - 6}" y="${cy - 6}" width="12" height="12" rx="2" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <rect x="${cx - 3}" y="${cy - 3}" width="6" height="6" rx="1" fill="${stroke}"/>
    `;
  },

  'azure-aci': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <rect x="${cx - 6}" y="${cy - 6}" width="12" height="12" rx="2" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <line x1="${cx - 6}" y1="${cy}" x2="${cx + 6}" y2="${cy}" stroke="${stroke}" stroke-width="0.8"/>
      <line x1="${cx}" y1="${cy - 6}" x2="${cx}" y2="${cy + 6}" stroke="${stroke}" stroke-width="0.8"/>
    `;
  },

  // ==========================================
  // AZURE STORAGE
  // ==========================================
  'azure-blob': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <ellipse cx="${cx}" cy="${cy - 5}" rx="6" ry="2.2" fill="none" stroke="${stroke}" stroke-width="1.1"/>
      <path d="M${cx - 6},${cy - 5} v10 c0,1.4 2.5,2.2 6,2.2 s6,-0.8 6,-2.2 v-10" fill="none" stroke="${stroke}" stroke-width="1.1"/>
      <circle cx="${cx}" cy="${cy + 1}" r="2" fill="${stroke}"/>
    `;
  },

  'azure-files': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <path d="M${cx - 6},${cy - 6} h4 l2,2 h5 a1.5,1.5 0 0 1 1.5,1.5 v7 a1.5,1.5 0 0 1 -1.5,1.5 h-11 a1.5,1.5 0 0 1 -1.5,-1.5 v-9 a1.5,1.5 0 0 1 1.5,-1.5 z" fill="none" stroke="${stroke}" stroke-width="1.1"/>
      <line x1="${cx - 3}" y1="${cy + 2}" x2="${cx + 3}" y2="${cy + 2}" stroke="${stroke}" stroke-width="0.9"/>
    `;
  },

  'azure-queue': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <rect x="${cx - 6}" y="${cy - 5}" width="12" height="3" rx="0.8" fill="none" stroke="${stroke}" stroke-width="1"/>
      <rect x="${cx - 6}" y="${cy - 0.5}" width="12" height="3" rx="0.8" fill="none" stroke="${stroke}" stroke-width="1"/>
      <rect x="${cx - 6}" y="${cy + 4}" width="12" height="3" rx="0.8" fill="none" stroke="${stroke}" stroke-width="1"/>
    `;
  },

  'azure-table-storage': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <rect x="${cx - 6}" y="${cy - 6}" width="12" height="12" rx="1.5" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <line x1="${cx - 6}" y1="${cy - 2}" x2="${cx + 6}" y2="${cy - 2}" stroke="${stroke}" stroke-width="0.8"/>
      <line x1="${cx}" y1="${cy - 6}" x2="${cx}" y2="${cy + 6}" stroke="${stroke}" stroke-width="0.8"/>
    `;
  },

  'azure-disks': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <circle cx="${cx}" cy="${cy}" r="7" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <circle cx="${cx}" cy="${cy}" r="2" fill="none" stroke="${stroke}" stroke-width="1"/>
      <line x1="${cx}" y1="${cy + 2}" x2="${cx}" y2="${cy + 7}" stroke="${stroke}" stroke-width="1"/>
    `;
  },

  'azure-datalake': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <ellipse cx="${cx}" cy="${cy - 5}" rx="6" ry="2.2" fill="none" stroke="${stroke}" stroke-width="1.1"/>
      <path d="M${cx - 6},${cy - 5} v10 c0,1.4 2.5,2.2 6,2.2 s6,-0.8 6,-2.2 v-10" fill="none" stroke="${stroke}" stroke-width="1.1"/>
      <path d="M${cx - 4},${cy + 2} q4,-2 8,0" fill="none" stroke="${stroke}" stroke-width="1"/>
    `;
  },

  // ==========================================
  // AZURE DATABASE
  // ==========================================
  'azure-sql': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <ellipse cx="${cx}" cy="${cy - 5}" rx="6.5" ry="2.2" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <path d="M${cx - 6.5},${cy - 5} v10 c0,1.5 3,2.2 6.5,2.2 s6.5,-0.7 6.5,-2.2 v-10" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <text x="${cx}" y="${cy + 2}" font-size="6" font-weight="700" fill="${stroke}" text-anchor="middle" font-family="system-ui">SQL</text>
    `;
  },

  'azure-sql-mi': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <ellipse cx="${cx}" cy="${cy - 5}" rx="6.5" ry="2.2" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <path d="M${cx - 6.5},${cy - 5} v10 c0,1.5 3,2.2 6.5,2.2 s6.5,-0.7 6.5,-2.2 v-10" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <text x="${cx}" y="${cy + 2}" font-size="6" font-weight="700" fill="${stroke}" text-anchor="middle" font-family="system-ui">MI</text>
    `;
  },

  'azure-postgres': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <ellipse cx="${cx}" cy="${cy - 5}" rx="6.5" ry="2.2" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <path d="M${cx - 6.5},${cy - 5} v10 c0,1.5 3,2.2 6.5,2.2 s6.5,-0.7 6.5,-2.2 v-10" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <text x="${cx}" y="${cy + 2}" font-size="6" font-weight="700" fill="${stroke}" text-anchor="middle" font-family="system-ui">PG</text>
    `;
  },

  'azure-cosmos': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <circle cx="${cx}" cy="${cy}" r="3.5" fill="${stroke}"/>
      <ellipse cx="${cx}" cy="${cy}" rx="7.5" ry="3" fill="none" stroke="${stroke}" stroke-width="1.2" transform="rotate(-25 ${cx} ${cy})"/>
    `;
  },

  'azure-redis': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <polygon points="${cx},${cy - 7} ${cx + 7},${cy} ${cx},${cy + 7} ${cx - 7},${cy}" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <circle cx="${cx}" cy="${cy}" r="2" fill="${stroke}"/>
    `;
  },

  // ==========================================
  // AZURE NETWORKING
  // ==========================================
  'azure-vnet': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <rect x="${cx - 7}" y="${cy - 6}" width="14" height="12" rx="2" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <circle cx="${cx - 3}" cy="${cy - 2}" r="1.5" fill="${stroke}"/>
      <circle cx="${cx + 3}" cy="${cy + 2}" r="1.5" fill="${stroke}"/>
      <line x1="${cx - 3}" y1="${cy - 2}" x2="${cx + 3}" y2="${cy + 2}" stroke="${stroke}" stroke-width="1"/>
    `;
  },

  'azure-peering': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <line x1="${cx - 6}" y1="${cy}" x2="${cx + 6}" y2="${cy}" stroke="${stroke}" stroke-width="1.5"/>
      <polygon points="${cx - 4},${cy - 2.5} ${cx - 7},${cy} ${cx - 4},${cy + 2.5}" fill="${stroke}"/>
      <polygon points="${cx + 4},${cy - 2.5} ${cx + 7},${cy} ${cx + 4},${cy + 2.5}" fill="${stroke}"/>
    `;
  },

  'azure-expressroute': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <circle cx="${cx - 4}" cy="${cy}" r="3" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <circle cx="${cx + 4}" cy="${cy}" r="3" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <line x1="${cx - 1}" y1="${cy}" x2="${cx + 1}" y2="${cy}" stroke="${stroke}" stroke-width="1.5"/>
    `;
  },

  'azure-dns': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <circle cx="${cx}" cy="${cy}" r="7" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <text x="${cx}" y="${cy + 2.5}" font-size="6" font-weight="700" fill="${stroke}" text-anchor="middle" font-family="system-ui">DNS</text>
    `;
  },

  'azure-app-gw': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <rect x="${cx - 7}" y="${cy - 6}" width="14" height="12" rx="2" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <path d="M${cx - 4},${cy} h8 M${cx + 2},${cy - 3} l2,3 -2,3" stroke="${stroke}" stroke-width="1.1" stroke-linecap="round"/>
    `;
  },

  'azure-frontdoor': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <rect x="${cx - 6}" y="${cy - 7}" width="12" height="14" rx="1.5" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <circle cx="${cx + 2}" cy="${cy}" r="1.2" fill="${stroke}"/>
    `;
  },

  'azure-firewall': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <rect x="${cx - 7}" y="${cy - 6}" width="14" height="12" rx="1" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <line x1="${cx - 7}" y1="${cy}" x2="${cx + 7}" y2="${cy}" stroke="${stroke}" stroke-width="0.8"/>
      <line x1="${cx}" y1="${cy - 6}" x2="${cx}" y2="${cy}" stroke="${stroke}" stroke-width="0.8"/>
      <line x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy + 6}" stroke="${stroke}" stroke-width="0.8"/>
    `;
  },

  'azure-bastion': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <rect x="${cx - 6}" y="${cy - 5}" width="12" height="11" rx="1" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <polygon points="${cx - 6},${cy - 5} ${cx - 6},${cy - 8} ${cx - 3},${cy - 8} ${cx - 3},${cy - 5}" fill="${stroke}"/>
      <polygon points="${cx + 3},${cy - 5} ${cx + 3},${cy - 8} ${cx + 6},${cy - 8} ${cx + 6},${cy - 5}" fill="${stroke}"/>
    `;
  },

  // ==========================================
  // AZURE SECURITY
  // ==========================================
  'azure-entra': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <path d="M${cx - 6},${cy - 6} h12 l1.5,4 c0,4.5 -4.5,8 -7.5,9 c-3,-1 -7.5,-4.5 -7.5,-9 z" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <circle cx="${cx}" cy="${cy - 2}" r="2" fill="${stroke}"/>
      <path d="M${cx - 3},${cy + 4} c0,-1.5 1.5,-2 3,-2 s3,0.5 3,2" fill="none" stroke="${stroke}" stroke-width="1"/>
    `;
  },

  'azure-keyvault': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <rect x="${cx - 6}" y="${cy - 5}" width="12" height="11" rx="2" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <circle cx="${cx}" cy="${cy}" r="2" fill="none" stroke="${stroke}" stroke-width="1.1"/>
      <line x1="${cx}" y1="${cy + 2}" x2="${cx}" y2="${cy + 4}" stroke="${stroke}" stroke-width="1.1"/>
    `;
  },

  'azure-sentinel': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <circle cx="${cx}" cy="${cy}" r="7" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <circle cx="${cx}" cy="${cy}" r="3.5" fill="none" stroke="${stroke}" stroke-width="1"/>
      <polygon points="${cx},${cy - 3.5} ${cx + 5},${cy - 5} ${cx},${cy}" fill="${stroke}"/>
    `;
  },

  'azure-nsg': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <path d="M${cx - 6},${cy - 6} h12 l1,4 c0,4 -4,7 -7,8 c-3,-1 -7,-4 -7,-8 z" fill="none" stroke="${stroke}" stroke-width="1.1"/>
      <line x1="${cx - 4}" y1="${cy}" x2="${cx + 4}" y2="${cy}" stroke="${stroke}" stroke-width="1"/>
    `;
  },

  // ==========================================
  // AZURE INTEGRATION & MONITORING
  // ==========================================
  'azure-apim': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <rect x="${cx - 7}" y="${cy - 6}" width="14" height="12" rx="2" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <text x="${cx}" y="${cy + 2.5}" font-size="6" font-weight="700" fill="${stroke}" text-anchor="middle" font-family="system-ui">API</text>
    `;
  },

  'azure-servicebus': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <rect x="${cx - 7}" y="${cy - 5}" width="14" height="10" rx="2" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <circle cx="${cx - 4}" cy="${cy + 3}" r="1.5" fill="${stroke}"/>
      <circle cx="${cx + 4}" cy="${cy + 3}" r="1.5" fill="${stroke}"/>
      <line x1="${cx - 7}" y1="${cy}" x2="${cx + 7}" y2="${cy}" stroke="${stroke}" stroke-width="0.8"/>
    `;
  },

  'azure-eventgrid': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <circle cx="${cx - 4}" cy="${cy - 4}" r="1.8" fill="${stroke}"/>
      <circle cx="${cx + 4}" cy="${cy - 4}" r="1.8" fill="${stroke}"/>
      <circle cx="${cx}" cy="${cy + 4}" r="1.8" fill="${stroke}"/>
      <line x1="${cx - 4}" y1="${cy - 4}" x2="${cx + 4}" y2="${cy - 4}" stroke="${stroke}" stroke-width="1"/>
      <line x1="${cx - 4}" y1="${cy - 4}" x2="${cx}" y2="${cy + 4}" stroke="${stroke}" stroke-width="1"/>
      <line x1="${cx + 4}" y1="${cy - 4}" x2="${cx}" y2="${cy + 4}" stroke="${stroke}" stroke-width="1"/>
    `;
  },

  'azure-eventhubs': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <circle cx="${cx}" cy="${cy}" r="3" fill="${stroke}"/>
      <path d="M${cx - 6},${cy - 5} a8,8 0 0 1 12,0 M${cx - 6},${cy + 5} a8,8 0 0 0 12,0" fill="none" stroke="${stroke}" stroke-width="1.2" stroke-linecap="round"/>
    `;
  },

  'azure-logicapps': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <rect x="${cx - 6}" y="${cy - 6}" width="5" height="5" rx="1" fill="none" stroke="${stroke}" stroke-width="1"/>
      <rect x="${cx + 1}" y="${cy + 1}" width="5" height="5" rx="1" fill="none" stroke="${stroke}" stroke-width="1"/>
      <path d="M${cx - 1},${cy - 3.5} h4 v4" fill="none" stroke="${stroke}" stroke-width="1"/>
    `;
  },

  'azure-monitor': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <rect x="${cx - 7}" y="${cy - 6}" width="14" height="12" rx="2" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <path d="M${cx - 5},${cy + 2} l3,-5 l2,4 l3,-3" fill="none" stroke="${stroke}" stroke-width="1.2" stroke-linecap="round"/>
    `;
  },

  'azure-appinsights': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <circle cx="${cx - 1}" cy="${cy - 1}" r="5" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <line x1="${cx + 3}" y1="${cy + 3}" x2="${cx + 7}" y2="${cy + 7}" stroke="${stroke}" stroke-width="1.4" stroke-linecap="round"/>
      <path d="M${cx - 3},${cy} l2,-2 l2,3" fill="none" stroke="${stroke}" stroke-width="1"/>
    `;
  },

  'azure-loganalytics': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <ellipse cx="${cx - 2}" cy="${cy - 4}" rx="5" ry="2" fill="none" stroke="${stroke}" stroke-width="1"/>
      <path d="M${cx - 7},${cy - 4} v8 c0,1.2 2.2,2 5,2 s5,-0.8 5,-2 v-8" fill="none" stroke="${stroke}" stroke-width="1"/>
      <line x1="${cx + 2}" y1="${cy + 2}" x2="${cx + 6}" y2="${cy + 6}" stroke="${stroke}" stroke-width="1.4" stroke-linecap="round"/>
    `;
  },

  // ==========================================
  // AZURE DEVOPS & AI
  // ==========================================
  'azure-devops': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <path d="M${cx - 4},${cy} a3,3 0 1 1 0,-0.1 c2,3 6,3 8,0 a3,3 0 1 1 0,0.1 c-2,-3 -6,-3 -8,0 z" fill="none" stroke="${stroke}" stroke-width="1.2"/>
    `;
  },

  'azure-pipelines': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <polygon points="${cx - 6},${cy - 5} ${cx + 4},${cy - 5} ${cx + 7},${cy} ${cx + 4},${cy + 5} ${cx - 6},${cy + 5}" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <line x1="${cx - 2}" y1="${cy - 5}" x2="${cx + 1}" y2="${cy}" stroke="${stroke}" stroke-width="0.9"/>
    `;
  },

  'azure-repos': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <circle cx="${cx - 4}" cy="${cy - 4}" r="1.8" fill="${stroke}"/>
      <circle cx="${cx - 4}" cy="${cy + 4}" r="1.8" fill="${stroke}"/>
      <circle cx="${cx + 4}" cy="${cy}" r="1.8" fill="${stroke}"/>
      <path d="M${cx - 4},${cy - 2} v4 M${cx - 4},${cy} q4,0 6,0" fill="none" stroke="${stroke}" stroke-width="1.1"/>
    `;
  },

  'azure-acr': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <rect x="${cx - 7}" y="${cy - 6}" width="14" height="12" rx="2" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <rect x="${cx - 4}" y="${cy - 3}" width="8" height="6" fill="${stroke}" fill-opacity="0.2"/>
      <text x="${cx}" y="${cy + 1.5}" font-size="5.5" font-weight="700" fill="${stroke}" text-anchor="middle" font-family="system-ui">CR</text>
    `;
  },

  'azure-openai': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <path d="M${cx},${cy - 7} Q${cx},${cy} ${cx + 7},${cy} Q${cx},${cy} ${cx},${cy + 7} Q${cx},${cy} ${cx - 7},${cy} Q${cx},${cy} ${cx},${cy - 7}" fill="${stroke}"/>
      <circle cx="${cx + 5}" cy="${cy - 5}" r="1.2" fill="${stroke}"/>
    `;
  },

  'azure-ai-search': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <circle cx="${cx - 2}" cy="${cy - 2}" r="5" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <line x1="${cx + 2}" y1="${cy + 2}" x2="${cx + 7}" y2="${cy + 7}" stroke="${stroke}" stroke-width="1.4" stroke-linecap="round"/>
      <circle cx="${cx - 2}" cy="${cy - 2}" r="1.5" fill="${stroke}"/>
    `;
  },

  'azure-datafactory': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <polygon points="${cx - 6},${cy + 6} ${cx - 6},${cy - 3} ${cx - 2},${cy} ${cx - 2},${cy - 3} ${cx + 2},${cy} ${cx + 2},${cy - 3} ${cx + 6},${cy} ${cx + 6},${cy + 6}" fill="none" stroke="${stroke}" stroke-width="1.2"/>
    `;
  },

  'azure-databricks': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <polygon points="${cx},${cy - 7} ${cx + 7},${cy - 2} ${cx},${cy + 2} ${cx - 7},${cy - 2}" fill="none" stroke="${stroke}" stroke-width="1"/>
      <polygon points="${cx},${cy - 2} ${cx + 7},${cy + 3} ${cx},${cy + 7} ${cx - 7},${cy + 3}" fill="none" stroke="${stroke}" stroke-width="1"/>
    `;
  },

  'azure-synapse': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <circle cx="${cx}" cy="${cy}" r="6.5" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <line x1="${cx - 6.5}" y1="${cy}" x2="${cx + 6.5}" y2="${cy}" stroke="${stroke}" stroke-width="1"/>
      <line x1="${cx}" y1="${cy - 6.5}" x2="${cx}" y2="${cy + 6.5}" stroke="${stroke}" stroke-width="1"/>
    `;
  },

  'azure-fabric': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <polygon points="${cx},${cy - 7} ${cx + 7},${cy} ${cx},${cy + 7} ${cx - 7},${cy}" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <polygon points="${cx},${cy - 4} ${cx + 4},${cy} ${cx},${cy + 4} ${cx - 4},${cy}" fill="${stroke}"/>
    `;
  },

  'azure-powerbi': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <rect x="${cx - 6}" y="${cy - 1}" width="3" height="7" rx="0.5" fill="${stroke}"/>
      <rect x="${cx - 1.5}" y="${cy - 4}" width="3" height="10" rx="0.5" fill="${stroke}"/>
      <rect x="${cx + 3}" y="${cy - 7}" width="3" height="13" rx="0.5" fill="${stroke}"/>
    `;
  },

  'azure-iothub': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <circle cx="${cx}" cy="${cy}" r="3" fill="${stroke}"/>
      <path d="M${cx - 6},${cy - 4} a7,7 0 0 1 12,0 M${cx - 6},${cy + 4} a7,7 0 0 0 12,0" fill="none" stroke="${stroke}" stroke-width="1.2" stroke-linecap="round"/>
    `;
  },

  // ==========================================
  // GENERIC ARCHITECTURE
  // ==========================================
  'generic-user': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <circle cx="${cx}" cy="${cy - 3}" r="3.5" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <path d="M${cx - 6},${cy + 7} c0,-3.5 3,-5 6,-5 s6,1.5 6,5" fill="none" stroke="${stroke}" stroke-width="1.2"/>
    `;
  },

  'generic-browser': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <rect x="${cx - 7}" y="${cy - 6}" width="14" height="12" rx="1.5" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <line x1="${cx - 7}" y1="${cy - 2}" x2="${cx + 7}" y2="${cy - 2}" stroke="${stroke}" stroke-width="0.9"/>
      <circle cx="${cx - 4.5}" cy="${cy - 4}" r="0.7" fill="${stroke}"/>
      <circle cx="${cx - 2.5}" cy="${cy - 4}" r="0.7" fill="${stroke}"/>
    `;
  },

  'generic-mobile': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <rect x="${cx - 5}" y="${cy - 7}" width="10" height="14" rx="2" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <circle cx="${cx}" cy="${cy + 4.5}" r="0.8" fill="${stroke}"/>
      <line x1="${cx - 2}" y1="${cy - 5}" x2="${cx + 2}" y2="${cy - 5}" stroke="${stroke}" stroke-width="0.8"/>
    `;
  },

  'generic-frontend': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <rect x="${cx - 7}" y="${cy - 6}" width="14" height="12" rx="1.5" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <line x1="${cx - 7}" y1="${cy - 2}" x2="${cx + 7}" y2="${cy - 2}" stroke="${stroke}" stroke-width="0.8"/>
      <rect x="${cx - 5}" y="${cy}" width="4" height="4" fill="${stroke}" fill-opacity="0.3"/>
      <line x1="${cx + 1}" y1="${cy}" x2="${cx + 5}" y2="${cy}" stroke="${stroke}" stroke-width="0.8"/>
      <line x1="${cx + 1}" y1="${cy + 2.5}" x2="${cx + 5}" y2="${cy + 2.5}" stroke="${stroke}" stroke-width="0.8"/>
    `;
  },

  'generic-backend': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <rect x="${cx - 7}" y="${cy - 6}" width="14" height="12" rx="1.5" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <circle cx="${cx}" cy="${cy}" r="3" fill="none" stroke="${stroke}" stroke-width="1"/>
      <line x1="${cx}" y1="${cy - 3}" x2="${cx}" y2="${cy - 5}" stroke="${stroke}" stroke-width="1"/>
      <line x1="${cx}" y1="${cy + 3}" x2="${cx}" y2="${cy + 5}" stroke="${stroke}" stroke-width="1"/>
      <line x1="${cx - 3}" y1="${cy}" x2="${cx - 5}" y2="${cy}" stroke="${stroke}" stroke-width="1"/>
      <line x1="${cx + 3}" y1="${cy}" x2="${cx + 5}" y2="${cy}" stroke="${stroke}" stroke-width="1"/>
    `;
  },

  'generic-api': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <circle cx="${cx - 3}" cy="${cy}" r="3" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <path d="M${cx},${cy} h5 M${cx + 3},${cy - 2.5} l2.5,2.5 -2.5,2.5" stroke="${stroke}" stroke-width="1.2" stroke-linecap="round"/>
    `;
  },

  'generic-microservice': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <polygon points="${cx},${cy - 7} ${cx + 6},${cy - 3} ${cx + 6},${cy + 4} ${cx},${cy + 8} ${cx - 6},${cy + 4} ${cx - 6},${cy - 3}" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <circle cx="${cx}" cy="${cy}" r="1.5" fill="${stroke}"/>
    `;
  },

  'generic-loadbalancer': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <circle cx="${cx - 5}" cy="${cy}" r="1.8" fill="${stroke}"/>
      <circle cx="${cx + 5}" cy="${cy - 4}" r="1.8" fill="${stroke}"/>
      <circle cx="${cx + 5}" cy="${cy + 4}" r="1.8" fill="${stroke}"/>
      <path d="M${cx - 3},${cy} h3 q3,0 3,-3 h1 M${cx},${cy} q3,0 3,3 h1" fill="none" stroke="${stroke}" stroke-width="1.1"/>
    `;
  },

  'generic-gateway': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <rect x="${cx - 7}" y="${cy - 6}" width="14" height="12" rx="2" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <path d="M${cx - 3},${cy} h6 M${cx + 1},${cy - 2.5} l2.5,2.5 -2.5,2.5" stroke="${stroke}" stroke-width="1.1" stroke-linecap="round"/>
    `;
  },

  'generic-database': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <ellipse cx="${cx}" cy="${cy - 5}" rx="6" ry="2" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <path d="M${cx - 6},${cy - 5} v10 c0,1.4 2.7,2 6,2 s6,-0.6 6,-2 v-10" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <path d="M${cx - 6},${cy} c0,1.4 2.7,2 6,2 s6,-0.6 6,-2" fill="none" stroke="${stroke}" stroke-width="1"/>
    `;
  },

  'generic-cache': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <polygon points="${cx},${cy - 7} ${cx + 7},${cy} ${cx},${cy + 7} ${cx - 7},${cy}" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <path d="M${cx + 1},${cy - 4} l-2.5,4 h3 l-1.5,4 4,-5 h-2.5 z" fill="${stroke}"/>
    `;
  },

  'generic-queue': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <rect x="${cx - 6}" y="${cy - 4}" width="3" height="8" rx="0.8" fill="none" stroke="${stroke}" stroke-width="1"/>
      <rect x="${cx - 1.5}" y="${cy - 4}" width="3" height="8" rx="0.8" fill="none" stroke="${stroke}" stroke-width="1"/>
      <rect x="${cx + 3}" y="${cy - 4}" width="3" height="8" rx="0.8" fill="none" stroke="${stroke}" stroke-width="1"/>
    `;
  },

  'generic-eventbus': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <line x1="${cx - 7}" y1="${cy}" x2="${cx + 7}" y2="${cy}" stroke="${stroke}" stroke-width="2" stroke-linecap="round"/>
      <circle cx="${cx - 4}" cy="${cy - 4}" r="1.8" fill="${stroke}"/>
      <circle cx="${cx + 4}" cy="${cy + 4}" r="1.8" fill="${stroke}"/>
      <line x1="${cx - 4}" y1="${cy - 4}" x2="${cx - 4}" y2="${cy}" stroke="${stroke}" stroke-width="1"/>
      <line x1="${cx + 4}" y1="${cy + 4}" x2="${cx + 4}" y2="${cy}" stroke="${stroke}" stroke-width="1"/>
    `;
  },

  'generic-worker': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <circle cx="${cx}" cy="${cy}" r="3" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <path d="M${cx},${cy - 6} v3 M${cx},${cy + 3} v3 M${cx - 6},${cy} h3 M${cx + 3},${cy} h3" stroke="${stroke}" stroke-width="1.2"/>
    `;
  },

  'generic-scheduler': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <circle cx="${cx}" cy="${cy}" r="6.5" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <polyline points="${cx},${cy - 4} ${cx},${cy} ${cx + 3},${cy}" fill="none" stroke="${stroke}" stroke-width="1.2" stroke-linecap="round"/>
    `;
  },

  'generic-cdn': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <circle cx="${cx}" cy="${cy}" r="7" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <ellipse cx="${cx}" cy="${cy}" rx="3" ry="7" fill="none" stroke="${stroke}" stroke-width="0.8"/>
      <line x1="${cx - 7}" y1="${cy}" x2="${cx + 7}" y2="${cy}" stroke="${stroke}" stroke-width="0.8"/>
    `;
  },

  'generic-firewall': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <rect x="${cx - 7}" y="${cy - 6}" width="14" height="12" rx="1" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <line x1="${cx - 7}" y1="${cy}" x2="${cx + 7}" y2="${cy}" stroke="${stroke}" stroke-width="0.8"/>
      <line x1="${cx}" y1="${cy - 6}" x2="${cx}" y2="${cy}" stroke="${stroke}" stroke-width="0.8"/>
      <line x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy + 6}" stroke="${stroke}" stroke-width="0.8"/>
    `;
  },

  'generic-k8s': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <polygon points="${cx},${cy - 7} ${cx + 6},${cy - 3} ${cx + 6},${cy + 4} ${cx},${cy + 8} ${cx - 6},${cy + 4} ${cx - 6},${cy - 3}" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <circle cx="${cx}" cy="${cy}" r="2" fill="${stroke}"/>
      <line x1="${cx}" y1="${cy - 7}" x2="${cx}" y2="${cy - 2}" stroke="${stroke}" stroke-width="1"/>
      <line x1="${cx + 6}" y1="${cy + 4}" x2="${cx + 2}" y2="${cy + 1}" stroke="${stroke}" stroke-width="1"/>
      <line x1="${cx - 6}" y1="${cy + 4}" x2="${cx - 2}" y2="${cy + 1}" stroke="${stroke}" stroke-width="1"/>
    `;
  },

  'generic-container': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <rect x="${cx - 6}" y="${cy - 6}" width="12" height="12" rx="2" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <rect x="${cx - 4}" y="${cy - 4}" width="3.5" height="3.5" fill="${stroke}"/>
      <rect x="${cx + 0.5}" y="${cy - 4}" width="3.5" height="3.5" fill="${stroke}"/>
      <rect x="${cx - 4}" y="${cy + 0.5}" width="3.5" height="3.5" fill="${stroke}"/>
      <rect x="${cx + 0.5}" y="${cy + 0.5}" width="3.5" height="3.5" fill="${stroke}"/>
    `;
  },

  'generic-server': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <rect x="${cx - 7}" y="${cy - 6}" width="14" height="12" rx="1.5" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <line x1="${cx - 7}" y1="${cy - 2}" x2="${cx + 7}" y2="${cy - 2}" stroke="${stroke}" stroke-width="0.8"/>
      <line x1="${cx - 7}" y1="${cy + 2}" x2="${cx + 7}" y2="${cy + 2}" stroke="${stroke}" stroke-width="0.8"/>
      <circle cx="${cx + 4}" cy="${cy - 4}" r="0.7" fill="${stroke}"/>
      <circle cx="${cx + 4}" cy="${cy}" r="0.7" fill="${stroke}"/>
      <circle cx="${cx + 4}" cy="${cy + 4}" r="0.7" fill="${stroke}"/>
    `;
  },

  'generic-vm': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <rect x="${cx - 7}" y="${cy - 6}" width="14" height="10" rx="1.5" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <line x1="${cx - 3}" y1="${cy + 6}" x2="${cx + 3}" y2="${cy + 6}" stroke="${stroke}" stroke-width="1.2"/>
      <line x1="${cx}" y1="${cy + 4}" x2="${cx}" y2="${cy + 6}" stroke="${stroke}" stroke-width="1.2"/>
      <text x="${cx}" y="${cy + 1.5}" font-size="6.5" font-weight="700" fill="${stroke}" text-anchor="middle" font-family="system-ui">VM</text>
    `;
  },

  'generic-monitoring': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <rect x="${cx - 7}" y="${cy - 6}" width="14" height="12" rx="1.5" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <path d="M${cx - 5},${cy + 2} l3,-5 l2,4 l3,-3" fill="none" stroke="${stroke}" stroke-width="1.2" stroke-linecap="round"/>
    `;
  },

  'generic-logging': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <rect x="${cx - 6}" y="${cy - 7}" width="12" height="14" rx="1.5" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <line x1="${cx - 3}" y1="${cy - 3}" x2="${cx + 3}" y2="${cy - 3}" stroke="${stroke}" stroke-width="1"/>
      <line x1="${cx - 3}" y1="${cy}" x2="${cx + 3}" y2="${cy}" stroke="${stroke}" stroke-width="1"/>
      <line x1="${cx - 3}" y1="${cy + 3}" x2="${cx + 1}" y2="${cy + 3}" stroke="${stroke}" stroke-width="1"/>
    `;
  },

  'azure-loadbalancer': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <circle cx="${cx - 4}" cy="${cy - 4}" r="2" fill="none" stroke="${stroke}" stroke-width="1.1"/>
      <circle cx="${cx - 4}" cy="${cy + 4}" r="2" fill="none" stroke="${stroke}" stroke-width="1.1"/>
      <circle cx="${cx + 4}" cy="${cy}" r="2.2" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <path d="M${cx - 2},${cy - 3} L${cx + 2},${cy - 1} M${cx - 2},${cy + 3} L${cx + 2},${cy + 1}" stroke="${stroke}" stroke-width="1"/>
    `;
  },

  'azure-nat': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <rect x="${cx - 6}" y="${cy - 6}" width="12" height="12" rx="2" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <path d="M${cx - 3},${cy} h6 m-2,-2 l2,2 -2,2" stroke="${stroke}" stroke-width="1.1" stroke-linecap="round"/>
    `;
  },

  'azure-vpngw': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <rect x="${cx - 6}" y="${cy - 2}" width="12" height="8" rx="2" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <path d="M${cx - 4},${cy - 2} a4,4 0 0 1 8,0" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <circle cx="${cx}" cy="${cy + 2}" r="1" fill="${stroke}"/>
    `;
  },

  'azure-privatelink': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <path d="M${cx - 3},${cy - 2} a3,3 0 0 1 4.5,0 l1,1 a3,3 0 0 1 0,4.5 l-2,2 a3,3 0 0 1 -4.5,0" fill="none" stroke="${stroke}" stroke-width="1.1"/>
      <path d="M${cx + 3},${cy + 2} a3,3 0 0 1 -4.5,0 l-1,-1 a3,3 0 0 1 0,-4.5 l2,-2 a3,3 0 0 1 4.5,0" fill="none" stroke="${stroke}" stroke-width="1.1"/>
    `;
  },

  'azure-trafficmanager': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <circle cx="${cx}" cy="${cy}" r="7" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <path d="M${cx - 4},${cy} h8 m-3,-3 l3,3 -3,3" stroke="${stroke}" stroke-width="1"/>
      <path d="M${cx},${cy - 4} v8" stroke="${stroke}" stroke-width="1"/>
    `;
  },

  'azure-managed-id': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <circle cx="${cx}" cy="${cy - 2.5}" r="3" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <path d="M${cx - 5},${cy + 6} a5,5 0 0 1 10,0" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <circle cx="${cx + 4.5}" cy="${cy - 2.5}" r="1.5" fill="${stroke}"/>
    `;
  },

  'azure-defender': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <path d="M${cx},${cy - 7} l6,2.5 v4.5 c0,4 -6,7 -6,7 s-6,-3 -6,-7 v-4.5 z" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <path d="M${cx - 2},${cy} l1.5,2 l3,-3.5" fill="none" stroke="${stroke}" stroke-width="1.1" stroke-linecap="round"/>
    `;
  },

  'azure-policy': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <rect x="${cx - 6}" y="${cy - 7}" width="12" height="14" rx="2" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <circle cx="${cx}" cy="${cy - 1}" r="2.5" fill="none" stroke="${stroke}" stroke-width="1"/>
      <line x1="${cx - 3}" y1="${cy + 4}" x2="${cx + 3}" y2="${cy + 4}" stroke="${stroke}" stroke-width="1"/>
    `;
  },

  'azure-automation': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <circle cx="${cx}" cy="${cy}" r="3" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <path d="M${cx},${cy - 6.5} v2 M${cx},${cy + 4.5} v2 M${cx - 6.5},${cy} h2 M${cx + 4.5},${cy} h2" stroke="${stroke}" stroke-width="1.2"/>
    `;
  },

  'azure-advisor': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <path d="M${cx - 4.5},${cy - 3} a4.5,4.5 0 1 1 9,0 c0,2.5 -2,3.5 -2,5 h-5 c0,-1.5 -2,-2.5 -2,-5 z" fill="none" stroke="${stroke}" stroke-width="1.1"/>
      <line x1="${cx - 2}" y1="${cy + 4}" x2="${cx + 2}" y2="${cy + 4}" stroke="${stroke}" stroke-width="1.2"/>
    `;
  },

  'azure-artifacts': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <rect x="${cx - 6}" y="${cy - 5}" width="12" height="11" rx="1.5" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <polyline points="${cx - 6},${cy - 1} ${cx},${cy + 2} ${cx + 6},${cy - 1}" fill="none" stroke="${stroke}" stroke-width="1"/>
      <line x1="${cx}" y1="${cy + 2}" x2="${cx}" y2="${cy + 6}" stroke="${stroke}" stroke-width="1"/>
    `;
  },

  'azure-ai-foundry': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <polygon points="${cx},${cy - 7} ${cx + 7},${cy} ${cx},${cy + 7} ${cx - 7},${cy}" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <circle cx="${cx}" cy="${cy}" r="2" fill="${stroke}"/>
    `;
  },

  'azure-machine-learning': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <circle cx="${cx - 4}" cy="${cy - 3}" r="2" fill="none" stroke="${stroke}" stroke-width="1"/>
      <circle cx="${cx + 4}" cy="${cy - 3}" r="2" fill="none" stroke="${stroke}" stroke-width="1"/>
      <circle cx="${cx}" cy="${cy + 4}" r="2" fill="none" stroke="${stroke}" stroke-width="1"/>
      <line x1="${cx - 2.5}" y1="${cy - 1.5}" x2="${cx - 1}" y2="${cy + 2.5}" stroke="${stroke}" stroke-width="1"/>
      <line x1="${cx + 2.5}" y1="${cy - 1.5}" x2="${cx + 1}" y2="${cy + 2.5}" stroke="${stroke}" stroke-width="1"/>
    `;
  },

  'azure-doc-intel': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <rect x="${cx - 6}" y="${cy - 7}" width="12" height="14" rx="2" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <circle cx="${cx + 1}" cy="${cy + 1}" r="3" fill="none" stroke="${stroke}" stroke-width="1.1"/>
      <line x1="${cx + 3.2}" y1="${cy + 3.2}" x2="${cx + 5.5}" y2="${cy + 5.5}" stroke="${stroke}" stroke-width="1.2"/>
    `;
  },

  'azure-streamanalytics': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <path d="M${cx - 6},${cy - 3} q3,-3 6,0 t6,0" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <path d="M${cx - 6},${cy + 2} q3,-3 6,0 t6,0" fill="none" stroke="${stroke}" stroke-width="1.2"/>
    `;
  },

  'azure-migrate': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <rect x="${cx - 7}" y="${cy - 5}" width="7" height="10" rx="1" fill="none" stroke="${stroke}" stroke-width="1.1"/>
      <path d="M${cx + 1},${cy} h5 m-2,-2 l2,2 -2,2" stroke="${stroke}" stroke-width="1.2" stroke-linecap="round"/>
    `;
  },

  'azure-asr': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <circle cx="${cx}" cy="${cy}" r="6.5" fill="none" stroke="${stroke}" stroke-width="1.1" stroke-dasharray="3 1.5"/>
      <polyline points="${cx - 2},${cy - 2} ${cx + 1},${cy + 1} ${cx + 4},${cy - 2}" fill="none" stroke="${stroke}" stroke-width="1.2" stroke-linecap="round"/>
    `;
  },

  'azure-arc': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <circle cx="${cx}" cy="${cy}" r="7" fill="none" stroke="${stroke}" stroke-width="1.1"/>
      <circle cx="${cx}" cy="${cy}" r="3" fill="none" stroke="${stroke}" stroke-width="1.1"/>
      <circle cx="${cx}" cy="${cy}" r="1" fill="${stroke}"/>
    `;
  },

  'azure-digitaltwins': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <rect x="${cx - 6}" y="${cy - 5}" width="6" height="10" rx="1" fill="none" stroke="${stroke}" stroke-width="1.1"/>
      <rect x="${cx}" y="${cy - 5}" width="6" height="10" rx="1" fill="none" stroke="${stroke}" stroke-width="1.1" stroke-dasharray="2 1"/>
    `;
  },

  'generic-external': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <rect x="${cx - 6}" y="${cy - 4}" width="10" height="10" rx="1.5" fill="none" stroke="${stroke}" stroke-width="1.1"/>
      <path d="M${cx},${cy - 4} h6 v6 M${cx + 6},${cy - 4} l-6,6" fill="none" stroke="${stroke}" stroke-width="1.2" stroke-linecap="round"/>
    `;
  },

  'generic-thirdparty': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <circle cx="${cx}" cy="${cy}" r="7" fill="none" stroke="${stroke}" stroke-width="1.1"/>
      <text x="${cx}" y="${cy + 2.5}" font-size="6.5" font-weight="700" fill="${stroke}" text-anchor="middle" font-family="system-ui">3P</text>
    `;
  },

  'generic-reverseproxy': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <line x1="${cx}" y1="${cy - 7}" x2="${cx}" y2="${cy + 7}" stroke="${stroke}" stroke-width="1.4"/>
      <path d="M${cx + 5},${cy - 3} h-8 m2,-2 l-2,2 2,2" stroke="${stroke}" stroke-width="1" stroke-linecap="round"/>
      <path d="M${cx - 5},${cy + 3} h8 m-2,-2 l2,2 -2,2" stroke="${stroke}" stroke-width="1" stroke-linecap="round"/>
    `;
  },

  'generic-webserver': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <rect x="${cx - 7}" y="${cy - 6}" width="14" height="12" rx="1.5" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <circle cx="${cx - 4}" cy="${cy}" r="1" fill="${stroke}"/>
      <text x="${cx + 2}" y="${cy + 2.5}" font-size="6" font-weight="700" fill="${stroke}" font-family="system-ui">WEB</text>
    `;
  },

  'generic-appserver': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <rect x="${cx - 7}" y="${cy - 6}" width="14" height="12" rx="1.5" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <circle cx="${cx - 4}" cy="${cy}" r="1" fill="${stroke}"/>
      <text x="${cx + 2}" y="${cy + 2.5}" font-size="6" font-weight="700" fill="${stroke}" font-family="system-ui">APP</text>
    `;
  },

  'generic-messagebroker': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <rect x="${cx - 7}" y="${cy - 5}" width="14" height="10" rx="1.5" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <circle cx="${cx}" cy="${cy}" r="2" fill="${stroke}"/>
      <line x1="${cx - 4}" y1="${cy}" x2="${cx - 2}" y2="${cy}" stroke="${stroke}" stroke-width="1"/>
      <line x1="${cx + 2}" y1="${cy}" x2="${cx + 4}" y2="${cy}" stroke="${stroke}" stroke-width="1"/>
    `;
  },

  'generic-filestorage': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <path d="M${cx - 6},${cy - 5} h4 l2,2 h6 v9 h-12 z" fill="none" stroke="${stroke}" stroke-width="1.2"/>
    `;
  },

  'generic-objectstorage': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <path d="M${cx - 6},${cy - 5} h12 l-2,11 h-8 z" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <line x1="${cx - 6}" y1="${cy - 1}" x2="${cx + 6}" y2="${cy - 1}" stroke="${stroke}" stroke-width="0.9"/>
    `;
  },

  'generic-idp': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <circle cx="${cx}" cy="${cy - 2.5}" r="3" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <path d="M${cx - 5.5},${cy + 6} a5.5,5.5 0 0 1 11,0" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <polygon points="${cx + 3},${cy - 6} ${cx + 7},${cy - 6} ${cx + 5},${cy - 3}" fill="${stroke}"/>
    `;
  },

  'generic-auth': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <rect x="${cx - 5}" y="${cy - 1}" width="10" height="8" rx="1.5" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <path d="M${cx - 3},${cy - 1} a3,3 0 0 1 6,0" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <circle cx="${cx}" cy="${cy + 3}" r="1" fill="${stroke}"/>
    `;
  },

  'generic-internet': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <circle cx="${cx}" cy="${cy}" r="7" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <ellipse cx="${cx}" cy="${cy}" rx="3" ry="7" fill="none" stroke="${stroke}" stroke-width="0.9"/>
      <line x1="${cx - 7}" y1="${cy}" x2="${cx + 7}" y2="${cy}" stroke="${stroke}" stroke-width="0.9"/>
    `;
  },

  'generic-vpn': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <rect x="${cx - 7}" y="${cy - 4}" width="14" height="8" rx="2" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <circle cx="${cx - 3}" cy="${cy}" r="1.2" fill="${stroke}"/>
      <circle cx="${cx + 3}" cy="${cy}" r="1.2" fill="${stroke}"/>
      <line x1="${cx - 1}" y1="${cy}" x2="${cx + 1}" y2="${cy}" stroke="${stroke}" stroke-width="1"/>
    `;
  },

  'generic-datacenter': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <rect x="${cx - 6}" y="${cy - 6}" width="12" height="4" rx="1" fill="none" stroke="${stroke}" stroke-width="1.1"/>
      <rect x="${cx - 6}" y="${cy - 1}" width="12" height="4" rx="1" fill="none" stroke="${stroke}" stroke-width="1.1"/>
      <rect x="${cx - 6}" y="${cy + 4}" width="12" height="4" rx="1" fill="none" stroke="${stroke}" stroke-width="1.1"/>
    `;
  },

  'generic-backup': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <path d="M${cx},${cy - 6} a6,6 0 1 1 -5,3" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <polyline points="${cx - 7},${cy - 5} ${cx - 5},${cy - 3} ${cx - 3},${cy - 5}" fill="none" stroke="${stroke}" stroke-width="1.2"/>
    `;
  },

  'generic-dr': (bx, by, stroke) => {
    const cx = bx + 12, cy = by + 12;
    return `
      <polygon points="${cx},${cy - 7} ${cx + 7},${cy + 6} ${cx - 7},${cy + 6}" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <line x1="${cx}" y1="${cy - 2}" x2="${cx}" y2="${cy + 2}" stroke="${stroke}" stroke-width="1.2"/>
      <circle cx="${cx}" cy="${cy + 4.5}" r="0.8" fill="${stroke}"/>
    `;
  }
};

// Legacy shape aliases
CLOUD_ICONS['ec2-box'] = CLOUD_ICONS['aws-ec2'];
CLOUD_ICONS['lambda-box'] = CLOUD_ICONS['aws-lambda'];
CLOUD_ICONS['s3-box'] = CLOUD_ICONS['aws-s3'];
CLOUD_ICONS['ebs-box'] = CLOUD_ICONS['aws-ebs'];
CLOUD_ICONS['efs-box'] = CLOUD_ICONS['aws-efs'];
CLOUD_ICONS['aurora-box'] = CLOUD_ICONS['aws-aurora'];
CLOUD_ICONS['elasticache-box'] = CLOUD_ICONS['aws-elasticache'];
CLOUD_ICONS['dynamodb-box'] = CLOUD_ICONS['aws-dynamodb'];
CLOUD_ICONS['route53-box'] = CLOUD_ICONS['aws-route53'];
CLOUD_ICONS['cloudfront-box'] = CLOUD_ICONS['aws-cloudfront'];
CLOUD_ICONS['alb-box'] = CLOUD_ICONS['aws-alb'];
CLOUD_ICONS['nat-box'] = CLOUD_ICONS['aws-nat'];
CLOUD_ICONS['vpc-box'] = CLOUD_ICONS['aws-vpc'];
CLOUD_ICONS['vpc-endpoint-box'] = CLOUD_ICONS['aws-privatelink'];
CLOUD_ICONS['igw-box'] = CLOUD_ICONS['aws-igw'];
CLOUD_ICONS['fargate-box'] = CLOUD_ICONS['aws-fargate'];
CLOUD_ICONS['stepfunc-box'] = CLOUD_ICONS['aws-stepfunctions'];
CLOUD_ICONS['gateway-box'] = CLOUD_ICONS['aws-apigateway'];
CLOUD_ICONS['sqs-box'] = CLOUD_ICONS['aws-sqs'];
CLOUD_ICONS['sns-box'] = CLOUD_ICONS['aws-sns'];
CLOUD_ICONS['eventbridge-box'] = CLOUD_ICONS['aws-eventbridge'];
CLOUD_ICONS['amazonmq-box'] = CLOUD_ICONS['aws-amazonmq'];
CLOUD_ICONS['cloudwatch-box'] = CLOUD_ICONS['aws-cloudwatch'];
CLOUD_ICONS['cloudtrail-box'] = CLOUD_ICONS['aws-cloudtrail'];
CLOUD_ICONS['ssm-box'] = CLOUD_ICONS['aws-ssm'];
CLOUD_ICONS['xray-box'] = CLOUD_ICONS['aws-xray'];
CLOUD_ICONS['cicd-box'] = CLOUD_ICONS['aws-codepipeline'];
CLOUD_ICONS['sagemaker-box'] = CLOUD_ICONS['aws-sagemaker'];
CLOUD_ICONS['ai-box'] = CLOUD_ICONS['aws-bedrock'];
CLOUD_ICONS['agentcore-box'] = CLOUD_ICONS['aws-bedrock-agents'];
CLOUD_ICONS['search-box'] = CLOUD_ICONS['aws-opensearch'];
CLOUD_ICONS['etl-box'] = CLOUD_ICONS['aws-glue'];
CLOUD_ICONS['warehouse-box'] = CLOUD_ICONS['aws-redshift'];
CLOUD_ICONS['appsync-box'] = CLOUD_ICONS['aws-apigateway'];
CLOUD_ICONS['secrets-box'] = CLOUD_ICONS['aws-secrets'];
CLOUD_ICONS['waf-box'] = CLOUD_ICONS['aws-waf'];
CLOUD_ICONS['shield-box'] = CLOUD_ICONS['aws-shield'];
CLOUD_ICONS['cognito-box'] = CLOUD_ICONS['aws-cognito'];
CLOUD_ICONS['acm-box'] = CLOUD_ICONS['aws-acm'];

// Azure convenience aliases
CLOUD_ICONS['aws-transitgateway'] = CLOUD_ICONS['aws-transit-gw'];
CLOUD_ICONS['aws-directconnect'] = CLOUD_ICONS['aws-direct-connect'];
CLOUD_ICONS['aws-securityhub'] = CLOUD_ICONS['aws-security-hub'];
CLOUD_ICONS['aws-iotcore'] = CLOUD_ICONS['aws-iot-core'];
CLOUD_ICONS['azure-sql-database'] = CLOUD_ICONS['azure-sql'];
CLOUD_ICONS['azure-postgresql'] = CLOUD_ICONS['azure-postgres'];
CLOUD_ICONS['azure-cosmosdb'] = CLOUD_ICONS['azure-cosmos'];
CLOUD_ICONS['azure-managed-redis'] = CLOUD_ICONS['azure-redis'];
CLOUD_ICONS['azure-vnet-peering'] = CLOUD_ICONS['azure-peering'];
CLOUD_ICONS['azure-application-gateway'] = CLOUD_ICONS['azure-app-gw'];
CLOUD_ICONS['azure-appgw'] = CLOUD_ICONS['azure-app-gw'];
CLOUD_ICONS['azure-front-door'] = CLOUD_ICONS['azure-frontdoor'];
CLOUD_ICONS['azure-microsoft-entra'] = CLOUD_ICONS['azure-entra'];
CLOUD_ICONS['azure-managed-identities'] = CLOUD_ICONS['azure-managed-id'];
CLOUD_ICONS['azure-key-vault'] = CLOUD_ICONS['azure-keyvault'];
CLOUD_ICONS['azure-defender-for-cloud'] = CLOUD_ICONS['azure-defender'];
CLOUD_ICONS['azure-microsoft-sentinel'] = CLOUD_ICONS['azure-sentinel'];
CLOUD_ICONS['azure-network-security-groups'] = CLOUD_ICONS['azure-nsg'];
CLOUD_ICONS['azure-api-management'] = CLOUD_ICONS['azure-apim'];
CLOUD_ICONS['azure-service-bus'] = CLOUD_ICONS['azure-servicebus'];
CLOUD_ICONS['azure-event-grid'] = CLOUD_ICONS['azure-eventgrid'];
CLOUD_ICONS['azure-event-hubs'] = CLOUD_ICONS['azure-eventhubs'];
CLOUD_ICONS['azure-logic-apps'] = CLOUD_ICONS['azure-logicapps'];
CLOUD_ICONS['azure-application-insights'] = CLOUD_ICONS['azure-appinsights'];
CLOUD_ICONS['azure-log-analytics'] = CLOUD_ICONS['azure-loganalytics'];
CLOUD_ICONS['azure-container-registry'] = CLOUD_ICONS['azure-acr'];
CLOUD_ICONS['azure-data-factory'] = CLOUD_ICONS['azure-datafactory'];
CLOUD_ICONS['azure-synapse-analytics'] = CLOUD_ICONS['azure-synapse'];
CLOUD_ICONS['azure-stream-analytics'] = CLOUD_ICONS['azure-streamanalytics'];
CLOUD_ICONS['azure-site-recovery'] = CLOUD_ICONS['azure-asr'];
CLOUD_ICONS['azure-iot-hub'] = CLOUD_ICONS['azure-iothub'];

export const AWS_DB_ICONS = new Set([
  'aws-rds', 'aws-aurora', 'aws-dynamodb', 'aws-elasticache', 'aws-documentdb', 'aws-redshift', 'aws-redshift-db'
]);

export const AWS_STORAGE_ICONS = new Set([
  'aws-s3', 'aws-ebs', 'aws-efs', 'aws-glacier', 'aws-fsx'
]);

/**
 * Generate preview SVG markup for component card palette (supports light and dark modes)
 */
export function makeIconPreview(shape, stroke = 'currentColor', resourceShape = null) {
  const iconFn = CLOUD_ICONS[shape];
  if (!iconFn) {
    return `<rect x="6" y="6" width="48" height="26" rx="4" fill="var(--panel-bg)" stroke="${stroke}" stroke-width="1.2"/>`;
  }
  const res = resourceShape || (AWS_DB_ICONS.has(shape) ? 'cyl' : (AWS_STORAGE_ICONS.has(shape) ? 'storage' : null));
  // Cylinder preview
  if (res === 'cyl') {
    return `<path d="M12,10 a12,3 0 0 1 24,0 v14 a12,3 0 0 1 -24,0 z" fill="var(--panel-bg)" stroke="${stroke}" stroke-width="1.2"/><path d="M12,10 a12,3 0 0 0 24,0" fill="none" stroke="${stroke}" stroke-width="1.2"/><rect x="14" y="12" width="11" height="11" rx="2" fill="${stroke}" fill-opacity="0.12"/><g transform="translate(14, 12) scale(0.46)">${iconFn(0, 0, stroke, 'none')}</g>`;
  }
  // Storage canister preview
  if (res === 'storage') {
    return `<rect x="10" y="8" width="28" height="5" rx="1.5" fill="var(--panel-bg)" stroke="${stroke}" stroke-width="1.2"/><path d="M11,13 h26 v12 a4,4 0 0 1 -4,4 h-18 a4,4 0 0 1 -4,-4 z" fill="var(--panel-bg)" stroke="${stroke}" stroke-width="1.2"/><rect x="13" y="14" width="11" height="11" rx="2" fill="${stroke}" fill-opacity="0.12"/><g transform="translate(13, 14) scale(0.46)">${iconFn(0, 0, stroke, 'none')}</g>`;
  }
  // Client monitor preview
  if (res === 'client') {
    return `<rect x="8" y="7" width="32" height="18" rx="3" fill="var(--panel-bg)" stroke="${stroke}" stroke-width="1.2"/><path d="M18 28 h12 M24 25 v3" stroke="${stroke}" stroke-width="1.4" stroke-linecap="round"/><rect x="11" y="9" width="10" height="10" rx="2" fill="${stroke}" fill-opacity="0.12"/><g transform="translate(11, 9) scale(0.42)">${iconFn(0, 0, stroke, 'none')}</g>`;
  }
  // Mobile phone preview
  if (res === 'mobile') {
    return `<rect x="14" y="6" width="20" height="28" rx="5" fill="var(--panel-bg)" stroke="${stroke}" stroke-width="1.2"/><line x1="21" y1="9" x2="27" y2="9" stroke="${stroke}" stroke-width="1.2" stroke-linecap="round"/><line x1="22" y1="31" x2="26" y2="31" stroke="${stroke}" stroke-width="1.2" stroke-linecap="round"/><rect x="16" y="12" width="10" height="10" rx="2" fill="${stroke}" fill-opacity="0.12"/><g transform="translate(16, 12) scale(0.42)">${iconFn(0, 0, stroke, 'none')}</g>`;
  }
  // Server rack preview
  if (res === 'server') {
    return `<rect x="7" y="9" width="34" height="22" rx="3" fill="var(--panel-bg)" stroke="${stroke}" stroke-width="1.2"/><line x1="10" y1="13" x2="33" y2="13" stroke="${stroke}" stroke-width="0.8" opacity="0.4"/><line x1="10" y1="27" x2="33" y2="27" stroke="${stroke}" stroke-width="0.8" opacity="0.4"/><circle cx="36" cy="13" r="1.2" fill="${stroke}"/><rect x="10" y="14" width="11" height="11" rx="2" fill="${stroke}" fill-opacity="0.12"/><g transform="translate(10, 14) scale(0.46)">${iconFn(0, 0, stroke, 'none')}</g>`;
  }
  // Queue buffer preview
  if (res === 'queue') {
    return `<rect x="7" y="9" width="34" height="22" rx="11" fill="var(--panel-bg)" stroke="${stroke}" stroke-width="1.2"/><line x1="20" y1="9" x2="20" y2="31" stroke="${stroke}" stroke-width="0.9" opacity="0.3"/><line x1="26" y1="9" x2="26" y2="31" stroke="${stroke}" stroke-width="0.9" opacity="0.3"/><line x1="32" y1="9" x2="32" y2="31" stroke="${stroke}" stroke-width="0.9" opacity="0.3"/><rect x="10" y="14" width="11" height="11" rx="2" fill="${stroke}" fill-opacity="0.12"/><g transform="translate(10, 14) scale(0.46)">${iconFn(0, 0, stroke, 'none')}</g>`;
  }
  // Cloud preview
  if (res === 'cloud') {
    return `<path d="M12,25 h24 a6,6 0 0,0 5,-7 a7,7 0 0,0 -8,-5 a8,8 0 0,0 -12,2 a6,6 0 0,0 -9,10 z" fill="var(--panel-bg)" stroke="${stroke}" stroke-width="1.2"/><rect x="14" y="14" width="11" height="11" rx="2" fill="${stroke}" fill-opacity="0.12"/><g transform="translate(14, 14) scale(0.46)">${iconFn(0, 0, stroke, 'none')}</g>`;
  }
  return `<rect x="6" y="6" width="48" height="26" rx="4" fill="var(--panel-bg)" stroke="${stroke}" stroke-width="1.2"/><rect x="10" y="10" width="12" height="12" rx="2.5" fill="${stroke}" fill-opacity="0.12"/><g transform="translate(10, 10) scale(0.5)">${iconFn(0, 0, stroke, 'none')}</g>`;
}
