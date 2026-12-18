import { ExperienceItem, EducationItem } from '../types';

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'hima-kominfo',
    organization: 'HIMAPROSIF UINSA',
    role: 'Website Development Division',
    type: 'Student organization',
    period: '2025 – Present',
    description: 'Maintain the WordPress site with a teammate, updating registration, committee profiles and announcements in Elementor.',
  },
  {
    id: 'spark',
    certificate: '/certificates/spark-software.png',
    organization: 'SPARK Community',
    role: 'Software Division',
    type: 'Community',
    period: '2025',
    description: 'Developed the Smart Waste dashboard page with other members of the software division.',
  },
  {
    id: 'proksi-2025',
    organization: 'PROKSI UINSA 2025',
    role: 'Public Relations & Speaker Liaison Officer',
    type: 'Event committee',
    period: '2025',
    description: 'Handled communication and coordination with speakers to help the event run smoothly.',
  },
  {
    id: 'commit',
    organization: 'UINSA × UiTM COMMIT',
    role: 'Member, Publication, Decoration & Documentation',
    type: 'Collaboration program',
    period: '2025',
    description: 'Designed publicity materials and certificates and documented the event in photos and video.',
  },
  {
    id: 'prisma',
    organization: 'PRISMA UINSA',
    role: 'Member, Finance',
    type: 'Student organization',
    period: '2025',
    description: 'Explored sponsorship opportunities and helped manage the event budget and financial records.',
  },
];

export const CREDENTIALS: { title: string; issuer: string; year: string; url?: string }[] = [
  { title: 'Silver medal · RAPID-MIND, World Youth Invention and Innovation Award', issuer: 'University Social Sciences · IYSA and Universitas Brawijaya', year: '2026', url: '/project/rapidmind' },
];

export const CERTIFICATES = [
  { title: 'Gemini Certified Student (University)', issuer: 'Google for Education', date: '2026-09-19', file: 'gemini-university' },
  { title: 'Getting Started with Python', issuer: 'Dicoding', date: '2025-04-11', file: 'python', verification: 'RVZKWJWM4ZD5' },
  { title: 'SQL Fundamentals', issuer: 'Dicoding', date: '2025-04-11', file: 'sql', verification: '07Z63E3LYZQR' },
  { title: 'Data Visualization Fundamentals', issuer: 'Dicoding', date: '2025-04-11', file: 'data-visualization', verification: 'ERZREJE9MXYV' },
  { title: 'AI Fundamentals', issuer: 'Dicoding', date: '2025-04-08', file: 'ai', verification: 'MEPJQGELLX3V' },
  { title: 'Data Science Fundamentals', issuer: 'Dicoding', date: '2025-04-08', file: 'data-science', verification: 'NVP75EKNVXR0' },
  { title: 'Software Division Member', issuer: 'SPARK Community', date: '2025', file: 'spark-software', image: true },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'uinsa',
    institution: 'UIN Sunan Ampel Surabaya',
    credential: "Bachelor's in Information Systems",
    detail: 'Faculty of Science and Technology · 2024 – Present · GPA 3.74/4.00',
    areas: [
      {
        title: 'Programming & app development',
        detail: 'Object-oriented programming in Java, desktop applications, and web and mobile development.',
      },
      {
        title: 'Databases',
        detail: 'SQL, relational design, CRUD operations, PostgreSQL and MySQL.',
      },
      {
        title: 'Systems analysis & design',
        detail: 'Requirements, process flows, and connecting business processes to technical solutions.',
      },
      {
        title: 'Data analytics & visualization',
        detail: 'RStudio, Looker Studio, and Python data and ML libraries.',
      },
      {
        title: 'IT governance & audit',
        detail: 'COBIT 2019, IT governance, and mapping security controls to ISO/IEC 27001 Annex A.',
      },
      {
        title: 'Infrastructure & data processing',
        detail: 'Hadoop, HDFS, Spark, and Linux/WSL environments.',
      },
    ],
  },
  {
    id: 'sman3',
    institution: 'SMAN 3 Surabaya',
    credential: 'Senior high school',
  },
];
