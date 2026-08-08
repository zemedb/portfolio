// Initial data for Zemed Brihanemeskel's Portfolio App

export const INITIAL_EXPERIENCES = [
  {
    id: 'exp-1',
    title: 'Front-End React Web Developer',
    organization: 'Qyas Tech Training & Freelance',
    category: 'Web Development',
    roleType: 'Technical',
    period: '2023 - Present',
    impact: 'Built 12+ responsive Web Applications with 99.8% UI fidelity',
    skills: ['React', 'JavaScript (ES6+)', 'Tailwind CSS', 'HTML5/CSS3', 'Git'],
    communicationSkill: 'Technical Storytelling & Client Requirement Gathering',
    description: 'Mastered modern React architecture, state management, dynamic routing, and component design at Qyas. Developed responsive web applications bridging client business objectives with intuitive user experiences.'
  },
  {
    id: 'exp-2',
    title: 'Professional Sales Specialist',
    organization: 'Enterprise Sales & Business Services',
    category: 'Sales',
    roleType: 'Commercial',
    period: '2023 - 2024 (1 Year)',
    impact: 'Exceeded sales targets by 125% & onboarded 45+ B2B clients',
    skills: ['B2B Sales', 'Lead Qualification', 'CRM Management', 'Pitch Presentations', 'Negotiation'],
    communicationSkill: 'Active Listening & Value-Based Persuasion',
    description: 'Managed full-cycle B2B sales pipelines from cold outreach to final closing. Utilized active listening and consultative communication to identify client pain points and deliver tailored solutions.'
  },
  {
    id: 'exp-3',
    title: 'Marketing Management Graduate',
    organization: 'Selale University',
    category: 'Marketing',
    roleType: 'Academic',
    period: '2019 - 2023',
    impact: 'Graduated with Honors in Marketing Management Strategy',
    skills: ['Consumer Behavior', 'Brand Strategy', 'Market Research', 'Digital Campaigns', 'CRO'],
    communicationSkill: 'Public Speaking & Cross-Functional Collaboration',
    description: 'Completed comprehensive degree program in Marketing Management at Selale University. Specialized in market analysis, promotional campaign design, customer relationship management, and sales funnel optimization.'
  },
  {
    id: 'exp-4',
    title: 'Hybrid Tech-Sales Strategist',
    organization: 'Consulting Projects',
    category: 'Hybrid',
    roleType: 'Strategic',
    period: '2024 - Present',
    impact: 'Increased web demo conversions by 38% through CRO landing pages',
    skills: ['Full-Stack Understanding', 'Funnel Analytics', 'A/B Testing', 'Client Demos'],
    communicationSkill: 'Translating Technical Features into Commercial Benefits',
    description: 'Synthesized marketing theories, 1 year of hands-on sales experience, and Qyas React coding expertise to build web applications engineered for maximum customer conversion and business value.'
  }
];

export const INITIAL_LEADS = [
  {
    id: 'lead-101',
    clientName: 'EthioTech Solutions',
    contactPerson: 'Abebe Tadesse',
    email: 'abebe@ethiotech.et',
    value: 120000, // ETB
    stage: 'Proposal Sent',
    category: 'Web Development',
    probability: 80,
    notes: 'Requested custom React dashboard with inventory management.'
  },
  {
    id: 'lead-102',
    clientName: 'Habesha Organics',
    contactPerson: 'Bethlehem Worku',
    email: 'bety@habeshaorganics.com',
    value: 85000,
    stage: 'Closed-Won',
    category: 'Marketing Campaign',
    probability: 100,
    notes: 'E-commerce website launch + social media marketing integration.'
  },
  {
    id: 'lead-103',
    clientName: 'Merkato Retail Logistics',
    contactPerson: 'Dawit Solomon',
    email: 'dawit@merkatologistics.et',
    value: 195000,
    stage: 'Qualified',
    category: 'Hybrid',
    probability: 60,
    notes: 'POS web interface integration + sales staff communication training.'
  },
  {
    id: 'lead-104',
    clientName: 'Selale Dairy Collective',
    contactPerson: 'Tigist Haile',
    email: 'tigist@selaledairy.org',
    value: 65000,
    stage: 'Initial Contact',
    category: 'Sales Outreach',
    probability: 30,
    notes: 'Direct outreach for web portal branding and customer portal.'
  }
];

export const INITIAL_PASSES = [
  {
    passKey: 'PASS-ZM-2026-RECRUITER',
    clientName: 'VIP Recruiter / Hiring Manager',
    tier: 'Recruiter Admin',
    status: 'Active',
    expiresAt: '2026-12-31',
    permissions: ['Read Portfolio', 'View Sales Analytics', 'Download Resume', 'Direct Meeting Booking'],
    usageCount: 14,
    createdDate: '2026-01-15'
  },
  {
    passKey: 'PASS-ZM-2026-DEMO',
    clientName: 'Qyas Tech Showcase Evaluator',
    tier: 'Client Demo Pass',
    status: 'Active',
    expiresAt: '2026-09-30',
    permissions: ['Read Portfolio', 'Interactive Component Testing', 'Merkato Checkout Demo'],
    usageCount: 28,
    createdDate: '2026-02-01'
  },
  {
    passKey: 'PASS-ZM-2026-PARTNER',
    clientName: 'Selale Alumni Network',
    tier: 'Marketing Analytics',
    status: 'Expired',
    expiresAt: '2026-06-01',
    permissions: ['Read Portfolio', 'View Marketing Benchmarks'],
    usageCount: 9,
    createdDate: '2025-11-10'
  }
];

export const INITIAL_STORE_ITEMS = [
  {
    id: 'prod-1',
    name: 'Yirgacheffe Specialty Coffee Gift Bundle',
    category: 'Local Goods',
    priceETB: 1850,
    priceUSD: 16.50,
    stock: 42,
    rating: 4.9,
    salesCount: 128,
    conversionRate: 8.4,
    optimizedCopy: 'Hand-picked Ethiopian single-origin roast. Order now for complimentary artisanal clay cup.',
    standardCopy: 'Ethiopian roasted coffee beans 500g package.',
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80',
    badge: 'Best Seller'
  },
  {
    id: 'prod-2',
    name: 'Handwoven Ethiopian Shemma Scarf',
    category: 'Local Goods',
    priceETB: 2400,
    priceUSD: 21.00,
    stock: 18,
    rating: 4.8,
    salesCount: 84,
    conversionRate: 6.2,
    optimizedCopy: 'Authentic habesha handwoven cotton scarf crafted by master weavers in Addis Ababa.',
    standardCopy: 'Traditional cotton scarf available in multiple colors.',
    image: 'https://images.unsplash.com/photo-1607083206869-4c7672e72a8a?auto=format&fit=crop&w=600&q=80',
    badge: 'Artisanal'
  },
  {
    id: 'prod-3',
    name: 'Qyas React Full-Stack App Template',
    category: 'Tech Services',
    priceETB: 8500,
    priceUSD: 75.00,
    stock: 99,
    rating: 5.0,
    salesCount: 56,
    conversionRate: 11.2,
    optimizedCopy: 'Launch your React app in hours. Clean modular JSX, Tailwind UI, and Express API pre-configured.',
    standardCopy: 'React code starter pack with components.',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&q=80',
    badge: 'Digital Download'
  },
  {
    id: 'prod-4',
    name: 'Hybrid Marketing & Sales Conversion Sprint',
    category: 'Marketing Packages',
    priceETB: 25000,
    priceUSD: 220.00,
    stock: 5,
    rating: 5.0,
    salesCount: 19,
    conversionRate: 14.5,
    optimizedCopy: '1-on-1 strategy session with Zemed: Landing page CRO, pitch deck makeover, and React UI review.',
    standardCopy: 'Marketing consulting and web audit service package.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80',
    badge: 'High Value'
  }
];
