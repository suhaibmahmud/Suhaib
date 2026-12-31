import { BrainCircuit, Network, Bot, Code2, Database } from 'lucide-react';

type Project = {
  title: string;
  scope: string;
  overview: string;
  achievements: string[];
  stack: string[];
  metric?: string;
  kind: "ai" | "crm";
};

export const projects: Project[] = [
  {
    title: "SpeakSign AI",
    scope: "Bi-Directional Pakistani Sign Language Translator",
    overview: "A complete bi-directional sign language recognition and generation pipeline converting PSL video into Urdu or English text and translating spoken or written text back into animated 3D sign skeleton avatars.",
    achievements: ["Built a novel video dataset with 400+ samples across 20 sentence-level classes.", "Created an end-to-end keypoint extraction and temporal sequence classification pipeline with OpenCV, MediaPipe, and bidirectional LSTM/GRU architectures.", "Evaluated GRU, RNN, and LSTM models and achieved over 85% continuous sequence recognition accuracy.", "Integrated 3D skeleton avatar rendering for reverse text-to-sign visual synthesis."],
    stack: ["Python", "OpenCV", "MediaPipe", "TensorFlow", "PyTorch", "LSTM", "GRU", "NumPy", "REST API", "Streamlit"],
    metric: "85%+ sequence accuracy",
    kind: "ai",
  },
  {
    title: "Lumbar Spine MRI Segmentation",
    scope: "Medical Deep Learning & Image Segmentation Pipeline",
    overview: "An automated deep learning segmentation pipeline designed to segment lumbar vertebrae and intervertebral discs from clinical MRI scans for early diagnosis of spinal stenosis.",
    achievements: ["Engineered DICOM/MRI normalization, CLAHE contrast equalization, and image augmentation pre-processing.", "Implemented and benchmarked U-Net and ResNet backbone architectures for fine-grained boundary detection.", "Combined a ResNet feature extractor with deep decoder heads for superior Dice coefficient scores and boundary precision."],
    stack: ["Python", "PyTorch", "Torchvision", "OpenCV", "U-Net", "ResNet", "Albumentations", "Matplotlib"],
    kind: "ai",
  },
  {
    title: "Data Center Traffic Anomaly Detection",
    scope: "Machine Learning Traineeship Project · CIS Technology Park",
    overview: "An unsupervised anomaly detection framework for enterprise data center server logs, built to identify abnormal spikes, suspicious access attempts, and packet drops.",
    achievements: ["Extracted and cleaned multi-gigabyte log streams into structured numerical time-series features.", "Trained Isolation Forest and Autoencoder models to detect anomalous system events with low false-positive rates."],
    stack: ["Python", "Scikit-learn", "Pandas", "NumPy", "Linux", "Jupyter"],
    kind: "ai",
  },
  {
    title: "GHL Autonomous Lead Pipeline",
    scope: "Production Client Workflow · SimpleTalk AI, Florida USA",
    overview: "An end-to-end CRM lead acquisition, qualification, and retention workflow architecture for North American clients using GoHighLevel and custom webhook services.",
    achievements: ["Automated multi-channel lead engagement across SMS, email, and calendar dispatch.", "Built dynamic lead-scoring based on prospect responsiveness, reducing manual sales follow-up by over 70%.", "Implemented trigger-based pipeline transitions, review automations, and custom-field synchronization through webhooks."],
    stack: ["GoHighLevel", "Webhooks", "REST APIs", "Zapier", "Twilio", "Mailgun", "CRM Design"],
    metric: "70%+ less manual follow-up",
    kind: "crm",
  },
  {
    title: "Conversational AI Lead Qualifier",
    scope: "AI Agent Engineering & Prompt Architecture",
    overview: "Prompt-engineered AI chatbot agents integrated into customer-facing widgets and CRM backends for 24/7 lead inquiries and appointment booking.",
    achievements: ["Engineered guarded system-prompt trees with dynamic variable injection.", "Enabled intent classification for immediate buyers, support queries, and cold inquiries, tagging CRM records accordingly."],
    stack: ["OpenAI API", "Claude", "Prompt Engineering", "Python", "CRM Webhooks", "JSON Schema"],
    metric: "Instant inbound triage",
    kind: "crm",
  },
  {
    title: "Data Center Inventory Manager",
    scope: "Full-Stack Web System & Server Deployment",
    overview: "An internal server and hardware inventory application that replaced fragmented manual records with an automated relational database management platform.",
    achievements: ["Built a backend with Django ORM, PostgreSQL, and secure role-based access control.", "Configured production deployment on Ubuntu using Nginx, Gunicorn, and SSL encryption."],
    stack: ["Django", "Python", "PostgreSQL", "JavaScript", "Bootstrap", "Nginx", "Gunicorn", "Ubuntu"],
    kind: "crm",
  },
];

export const skillGroups = [
  { icon: BrainCircuit, label: "Vision & Deep Learning", skills: ["OpenCV", "MediaPipe", "TensorFlow", "PyTorch", "YOLO", "U-Net", "ResNet", "LSTM", "GRU", "Video Analysis"] },
  { icon: Network, label: "CRM & Workflow Automation", skills: ["GoHighLevel", "Pipeline Architecture", "Lead Routing", "Trigger Automations", "SMS / Email", "Zapier", "Webhooks"] },
  { icon: Bot, label: "AI Agents & LLMs", skills: ["Prompt Engineering", "Function Calling", "Chatbots", "Context Management", "Guardrails"] },
  { icon: Code2, label: "Backend & Web", skills: ["Python", "SQL", "JavaScript", "HTML5", "CSS3", "Django", "Flask", "REST APIs"] },
  { icon: Database, label: "Cloud, Data & Tools", skills: ["PostgreSQL", "MySQL", "Linux", "Nginx", "Gunicorn", "Git", "Pandas", "Power BI"] },
];

export const jobs = [{ company: "SimpleTalk AI", place: "Florida, USA · Remote", role: "AI Automation Specialist / CRM & Workflow Engineer", tenure: "Apr 2026 – Present", points: ["Design and deploy end-to-end automated pipelines and AI agent workflows for US-based clients.", "Engineer GoHighLevel workflows for sales pipelines, contact nurturing, lead scoring, and automated scheduling.", "Develop prompts for AI agents to qualify prospects in real time and trigger multi-channel sequences.", "Translate business requirements into scalable, reliable architectures with minimal manual intervention."] }, { company: "CIS Technology Park", place: "Islamabad, Pakistan · Onsite", role: "Software & AI Trainee", tenure: "Aug 2025 – Oct 2025", points: ["Built and deployed a conversational Python AI chatbot for enterprise FAQ and support inquiries.", "Benchmarked anomaly detection algorithms on massive data center logs.", "Architected and deployed a Django inventory application on Ubuntu Linux servers with complete documentation."] }]