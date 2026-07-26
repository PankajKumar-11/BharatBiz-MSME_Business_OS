import { ProjectBlueprint } from '../types/agent';

export const SAMPLE_BLUEPRINTS: ProjectBlueprint[] = [
  {
    id: 'bharat-msme-kirana',
    title: 'BharatBiz - MSME Billing, GST & WhatsApp Reorder OS',
    category: 'Bharat Business / MSME',
    description: 'Bilingual (Hindi/English) kirana invoice scanner, WhatsApp receipt sender, GST tax calculator, and low-stock auto-reorder agent.',
    promptText: 'Build a Bharat MSME POS and Billing App with voice search in Hindi/English, automatic 18% GST calculation, WhatsApp PDF invoice generation button, and automated supplier reorder alerts.',
    previewImage: 'https://images.unsplash.com/photo-1556742049-0a6756598c11?w=600&auto=format&fit=crop&q=80',
    tags: ['GST Billing', 'WhatsApp API', 'Hindi Voice', 'MSME India']
  },
  {
    id: 'fintech-compliance-agent',
    title: 'FinShield - Expense Categorizer & Tax Auditor',
    category: 'Fintech / Domain Agent',
    description: 'Autonomous financial expense parser, real-time audit flagging, vendor receipt matching, and tax compliance auditor.',
    promptText: 'Create a Fintech Expense Dashboard with real-time rule-based transaction tagging, red-flag anomaly detector for tax audits, and monthly breakdown visualizer.',
    previewImage: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=600&auto=format&fit=crop&q=80',
    tags: ['Fintech', 'Tax Auditor', 'Compliance', 'Analytics']
  },
  {
    id: 'healthcare-triage-portal',
    title: 'PulseCare - Multimodal Patient Triage & Clinic Router',
    category: 'Healthcare / Societal Good',
    description: 'Patient symptom intake visualizer, emergency triage priority router, and Indic language prescription summary helper.',
    promptText: 'Build an emergency triage patient intake web app that accepts symptom photos, ranks patient urgency level, routes to available specialists, and generates clear action summaries.',
    previewImage: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&auto=format&fit=crop&q=80',
    tags: ['Healthcare', 'Triage Routing', 'Multimodal', 'Accessibility']
  },
  {
    id: 'developer-saas-studio',
    title: 'DevPulse SaaS - Microservice Scaffold & API Gateway',
    category: 'Agentic Coding',
    description: 'Architecture diagram to REST API schema generator, JWT auth layer, and automated OpenAPI documentation generator.',
    promptText: 'Generate a SaaS backend manager with multi-tenant workspace routing, JWT auth endpoint simulation, rate limiting meters, and live interactive API explorer.',
    previewImage: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&auto=format&fit=crop&q=80',
    tags: ['Vite React', 'Microservices', 'OpenAPI', 'Auth Gateway']
  },
  {
    id: 'ecommerce-multimodal',
    title: 'SnapStore - Wireframe-to-Live Storefront Studio',
    category: 'Multimodal Intelligence',
    description: 'Upload hand-drawn napkin sketch -> generate modern e-commerce checkout page with dynamic cart, search filters, and dark mode theme.',
    promptText: 'Convert a napkin sketch into a sleek dark-mode React e-commerce storefront with product gallery filter, live cart counter, and order checkout summary modal.',
    previewImage: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=600&auto=format&fit=crop&q=80',
    tags: ['Wireframe to Code', 'E-Commerce', 'Glassmorphism', 'Live Sandbox']
  }
];
