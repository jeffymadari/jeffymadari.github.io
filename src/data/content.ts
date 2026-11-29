// All site copy in one place. Wording carried over from the approved v1 site.

export const profile = {
  name: { first: 'Jeffy', last: 'Madari' },
  title: 'Enterprise, Cloud & AI Architect',
  tagline: 'Strategy, scale and governance.',
  status: 'Based in Hyderabad, India. Partnering with US healthcare teams.',
  role: 'Associate Director of Architecture, Optum (UnitedHealth Group)',
  bio: [
    { text: "For 20+ years I've turned " },
    { text: 'technology strategy into investment roadmaps', strong: true },
    { text: ', designed ' },
    { text: 'large-scale distributed and AI systems', strong: true },
    { text: ', and built the ' },
    { text: 'governance', strong: true },
    { text: ' that makes them safe to run in regulated healthcare.' }
  ],
  email: 'jeffymadari@gmail.com',
  linkedin: 'https://www.linkedin.com/in/jeffy-madari'
}

export const stats = [
  { value: 20, suffix: '+', label: 'years in architecture, cloud and AI' },
  { value: 25, suffix: '%', label: 'faster time-to-market from AI-assisted development' },
  { value: 20, suffix: '+', label: 'technology assets governed through the ARB' }
]

export const facts = [
  'Core member, Architecture Review Board',
  'Core member, AI Innovation Governance Group',
  'Built the Cloud Arsenals community of 200+ engineers',
  'Started the Tech Leadership Academy',
  'Healthcare and life sciences since 2007'
]

export type PillarKey = 'ea' | 'ai' | 'ds' | 'gov'

export const pillars: { key: PillarKey; title: string; lead: string; chips: string[] }[] = [
  {
    key: 'ea',
    title: 'Enterprise architecture',
    lead: 'I define technology roadmaps and consolidation opportunities that inform portfolio investment decisions, aligned to business strategy and IT priorities.',
    chips: ['TOGAF ADM', 'Target architecture', 'Roadmaps', 'Rationalization']
  },
  {
    key: 'ai',
    title: 'Applied AI architecture',
    lead: 'I design AI systems that hold up in production: RAG, LLM integration, agentic workflows and AI-assisted engineering.',
    chips: ['RAG', 'Azure OpenAI', 'Document Intelligence', 'Agentic AI']
  },
  {
    key: 'ds',
    title: 'Large-scale distributed systems',
    lead: 'I solution high-throughput, event-driven platforms that many teams build on.',
    chips: ['Apache Kafka', 'Microservices', 'CQRS', 'Azure & AWS']
  },
  {
    key: 'gov',
    title: 'AI & architecture governance',
    lead: 'As a core member of the Architecture Review Board and the AI Innovation Governance Group, I help set the standards designs are measured against.',
    chips: ['ARB', 'Design assurance', 'Responsible AI', 'Decision frameworks']
  }
]

export const filters: { key: 'all' | PillarKey; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'ea', label: 'Enterprise architecture' },
  { key: 'ai', label: 'AI systems' },
  { key: 'ds', label: 'Distributed systems' },
  { key: 'gov', label: 'Governance' }
]

export type CaseStudy = {
  title: string
  tags: PillarKey[]
  domain: PillarKey
  meta: string
  desc: { text: string; strong?: boolean }[]
  metrics: { value: string; label: string; trend?: 'up' | 'down' }[]
  stack: string[]
}

export const cases: CaseStudy[] = [
  {
    title: 'Portfolio roadmap and rationalization',
    tags: ['ea'],
    domain: 'ea',
    meta: 'Optum, 2018 to now',
    desc: [
      { text: 'Defined technology roadmaps and consolidation opportunities that ' },
      { text: 'informed portfolio investment decisions', strong: true },
      { text: ', re-architected assets ' },
      { text: 'along domain boundaries', strong: true },
      { text: ' to consolidate them and drive reuse, and removed Salesforce licensing from a field sales application.' }
    ],
    metrics: [
      { value: '30%', label: 'shorter delivery turnaround', trend: 'down' },
      { value: '0', label: 'Salesforce licences on the re-architected app' }
    ],
    stack: ['TOGAF ADM', 'Capability mapping', 'Domain-driven design', 'Roadmaps', 'Investment planning']
  },
  {
    title: 'AI chart extraction service',
    tags: ['ai', 'ds'],
    domain: 'ai',
    meta: 'Optum, in development',
    desc: [
      { text: 'OCR, ' },
      { text: 'vector-based RAG', strong: true },
      { text: ' and LLM integration, built as a throughput-first pipeline with ' },
      { text: 'input and output guardrails', strong: true },
      { text: ' and an ' },
      { text: 'AI gateway', strong: true },
      { text: ' around the LLM, evaluation and a ' },
      { text: 'feedback loop', strong: true },
      { text: ' that tunes retrieval, and ' },
      { text: 'observability and security', strong: true },
      { text: ' across every stage.' }
    ],
    metrics: [
      { value: '~200K', label: 'charts a day, design capacity' },
      { value: '3', label: 'quality measures: precision, recall, groundedness' }
    ],
    stack: ['Azure Document Intelligence', 'Vector search', 'AI gateway', 'LLM', 'Input & output guardrails', 'Evaluation', 'Observability', 'Security']
  },
  {
    title: 'AI-assisted, spec-driven development',
    tags: ['ai', 'gov'],
    domain: 'ai',
    meta: 'Optum, roadmap lead',
    desc: [
      { text: 'Led GitHub Spec Kit from proof of concept to a first production team, then ' },
      { text: 'embedded it in the enterprise AI-PDLC', strong: true },
      { text: '. Adopted by portfolio developers.' }
    ],
    metrics: [
      { value: '25%', label: 'faster time-to-market', trend: 'up' },
      { value: 'POC to standard', label: 'now part of the AI-PDLC' }
    ],
    stack: ['GitHub Spec Kit', 'AI-PDLC', 'GenAI', 'Developer enablement']
  },
  {
    title: 'Kafka event-driven integration backbone',
    tags: ['ds', 'ea'],
    domain: 'ds',
    meta: 'Optum, pioneer',
    desc: [
      { text: 'Replaced brittle point-to-point links with a ' },
      { text: 'high-throughput, multipoint event backbone', strong: true },
      { text: ', published as a reference architecture.' }
    ],
    metrics: [
      { value: 'Enterprise-wide', label: 'adopted as the integration standard' },
      { value: 'In production', label: 'still running at scale' }
    ],
    stack: ['Apache Kafka', 'Event-driven architecture', 'Integration patterns']
  },
  {
    title: 'App Gateway',
    tags: ['ds', 'ea'],
    domain: 'ds',
    meta: 'Optum, lead architect',
    desc: [
      { text: 'A ' },
      { text: 'unified, standards-compliant cloud entry point', strong: true },
      { text: ' for many assets, with RESTful contracts and Agile Solution Intent as the sign-off basis.' }
    ],
    metrics: [
      { value: '1', label: 'entry point instead of one per asset' },
      { value: 'Shared', label: 'platform foundation for delivery teams' }
    ],
    stack: ['API gateway', 'REST', 'Agile Solution Intent']
  },
  {
    title: 'Azure cloud migration',
    tags: ['ea', 'ds'],
    domain: 'ea',
    meta: 'Optum, target architecture lead',
    desc: [
      { text: 'Target architecture and end-to-end migration for several assets using the ' },
      { text: 'Well-Architected Framework', strong: true },
      { text: ', microservices, NoSQL and event-driven patterns.' }
    ],
    metrics: [
      { value: '25%', label: 'lower cloud infrastructure cost', trend: 'down' },
      { value: '4 pillars', label: 'cost, security, reliability, performance' }
    ],
    stack: ['Azure', 'Well-Architected', 'Microservices', 'NoSQL', 'FinOps']
  },
  {
    title: 'Architecture Review Board',
    tags: ['gov'],
    domain: 'gov',
    meta: 'Optum, core member',
    desc: [
      { text: 'Designs are reviewed against reference architectures and standards. Genuine exceptions go through a ' },
      { text: 'documented decision framework', strong: true },
      { text: ', so the cost of technical debt is visible.' }
    ],
    metrics: [
      { value: '20+', label: 'technology assets' },
      { value: '200+', label: 'engineers' }
    ],
    stack: ['Design assurance', 'Reference architecture', 'Technical debt']
  },
  {
    title: 'Responsible AI guardrails',
    tags: ['gov', 'ai'],
    domain: 'gov',
    meta: 'Optum, core member',
    desc: [
      { text: 'As part of the AI Innovation Governance Group, set ' },
      { text: 'reusable AI solution patterns', strong: true },
      { text: ' and guardrails for GenAI and agentic workloads.' }
    ],
    metrics: [
      { value: 'GenAI + agents', label: 'covered by the same standards' },
      { value: 'Portfolio-wide', label: 'shared bar for AI designs' }
    ],
    stack: ['Responsible AI', 'Agentic AI', 'AI patterns']
  }
]

export const earlier = [
  'Raised ledger cloud-migration throughput by 50% on the MYOB product at ValueLabs, as Enterprise Architect and Dev Manager for 13 engineers.',
  'Translated solution architecture into physical requirements for load, volume and business continuity.',
  'Designed distributed back ends with CQRS, competing consumers, health-check monitoring and stateless services.',
  'Architected a horizontally scalable e-commerce platform on Azure for eyewear retail.',
  'Delivered a full-stack mobility solution for DP World on iOS, Android and Windows Mobile, integrated with Oracle Apps.',
  'Designed an ETL framework for big-data backup and archival across varied data sources.',
  "Re-engineered Microsoft's OEM License and Product Management platform, working directly with Microsoft."
]

export const gates = [
  { title: 'Shape early', text: 'Engage with business, product and engineering while the initiative is still forming, and record trade-offs in Agile Solution Intent.' },
  { title: 'Review against the standard', text: 'Assess the design against reference architectures, principles, and security and compliance requirements, including HIPAA.' },
  { title: 'Decide exceptions openly', text: 'Separate warranted exceptions from convenient ones through a documented decision framework, and put the cost of technical debt in front of leaders.' },
  { title: 'Measure AI before scaling it', text: 'For AI workloads, apply guardrails and evaluate retrieval quality on context precision, context recall and groundedness.' }
]

export const leadership = [
  { title: 'Cloud Arsenals Community of Practice', text: 'Built and led a community of 200+ engineers sharing platform optimization standards and lifting engineering capability.' },
  { title: 'Tech Leadership Academy', text: 'Started a structured programme that develops senior architects and engineering leads, strengthening the succession pipeline.' },
  { title: 'Architecture Community of Practice', text: 'Mentor solution architects and principal engineers on GenAI, agentic AI and modern architecture patterns.' }
]

export const experience = [
  { when: '2018 to now', role: 'Associate Director of Architecture / Principal Engineer', org: 'Optum (UnitedHealth Group), Hyderabad', text: 'Enterprise architecture, AI governance and cloud transformation for a large healthcare portfolio.' },
  { when: '2017 to 2018', role: 'Enterprise Architect', org: 'ValueLabs, Hyderabad', text: 'Enterprise Architect and Dev Manager on the MYOB product, leading 13 engineers across architecture and delivery.' },
  { when: '2010 to 2016', role: 'Principal Architect', org: 'TechVedika', text: 'Technology roadmaps and Azure solutions for multiple clients, including DP World.' },
  { when: '2005 to 2010', role: 'Technical Architect', org: 'Mahindra Satyam', text: 'Solution architecture for Microsoft and others; senior tech lead at the GSK offshore development centre on clinical trial metrics software.' },
  { when: '2000 to 2005', role: 'Senior Software Engineer', org: 'Patni and start-ups', text: '.NET development across e-commerce, edtech and language learning.' }
]

export const skills = [
  { title: 'Architecture & governance', text: 'TOGAF ADM, target architecture, technology roadmaps, portfolio rationalization, ARB, design assurance, EA maturity models, Domain-Driven Design' },
  { title: 'Applied AI', text: 'GenAI, RAG and vector search, LLM integration, Azure OpenAI, Azure Document Intelligence, agentic workflows, responsible AI, MLOps' },
  { title: 'Distributed & cloud', text: 'Apache Kafka, event-driven architecture, microservices, CQRS, API gateways, NoSQL, Azure, AWS, Well-Architected, FinOps' },
  { title: 'Data, delivery & security', text: 'Azure Data Factory, data lakes, ETL, CI/CD, DevSecOps, platform engineering, security architecture, HIPAA' }
]

export const certs = [
  'TOGAF 9.1 Certified',
  'Azure Solutions Architect Expert (AZ-305)',
  'AWS Certified Solutions Architect, Associate',
  'Executive PG in Data Science & AI, IIT Roorkee',
  'Optum AI Dojo, Gen AI',
  'B.Com, University of Mumbai'
]

export const philosophy = 'Great architecture is invisible. It lets the business move fast, safely and at scale.'

export const contactLine =
  "Always happy to talk enterprise architecture, AI governance or distributed systems, whether that's a design problem, a talk or a collaboration."
