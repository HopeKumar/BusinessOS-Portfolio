// Centralized API Client for BusinessOS Portfolio

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080/api";

// High-fidelity fallback data in case the backend server is offline
const FALLBACK_PROJECTS = [
  {
    id: "businessos-core",
    title: "BusinessOS Core",
    subtitle: "Autonomous Operations Engine",
    oneLiner: "Automated inquiry processing, routing pipelines, and transaction mapping on autopilot.",
    metrics: "60% Admin Overhead Cut",
    problem: "Operational coordination was bottlenecked by manual spreadsheet syncing and delayed email triage routes.",
    role: "Lead Systems & AI Engineer",
    techs: ["Next.js", "FastAPI", "n8n", "PostgreSQL"],
    timeline: "8 Weeks",
    roi: "10x Development Cost Recovered in Q1",
  },
  {
    id: "facultypulse",
    title: "FacultyPulse",
    subtitle: "Academic Research LXP",
    oneLiner: "Semantic citation graphing and research intelligence vectors for high-yield discovery.",
    metrics: "20,000+ Researchers Qualified",
    problem: "Scholarly databases were fragmented and lacked unified semantic citation graphing systems.",
    role: "Full Stack AI Developer",
    techs: ["React", "Python", "Neo4j", "Gemini AI"],
    timeline: "12 Weeks",
    roi: "85% Acceleration in Academic Discovery",
  },
  {
    id: "hope-platform",
    title: "H.O.P.E. Platform",
    subtitle: "Clinical Intake Orchestrator",
    oneLiner: "HIPAA-compliant custom AI voice receptionists and live database scheduling sync.",
    metrics: "99.9% Booking Availability",
    problem: "Dental patient intakes and phone schedule coordination were highly prone to call drops and error rates.",
    role: "Core Platform Architect",
    techs: ["Next.js", "AWS", "FastAPI", "Twilio AI"],
    timeline: "10 Weeks",
    roi: "40% Appointment Conversions Increase",
  },
];

const FALLBACK_CASE_STUDIES: Record<string, any> = {
  "businessos-core": {
    id: "businessos-core",
    title: "BusinessOS Core",
    subtitle: "Autonomous Operations Engine",
    nextId: "facultypulse",
    nextTitle: "FacultyPulse",
    overview: "BusinessOS Core was designed to automate standard operational bottlenecks. We engineered a centralized event router that processes inbound customer queries, syncs records to localized PostgreSQL databases, validates credentials, and dispatches real-time operations commands on autopilot.",
    problem: "A growing logistics and consulting firm was losing up to 30% of sales opportunities due to manual lead triage delays. Inbound queries were routed to generic shared inboxes, where staff had to manually query legacy software systems to find customer record histories and match pricing models.",
    solution: "We designed an asynchronous pipeline using FastAPI and n8n workflow nodes. Inbound queries are instantly formatted by a semantic parsing queue. The data is mapped against structured PostgreSQL indexes to fetch history. If validated, the pipeline automatically generates quotes, saves them to DB state, and dispatches high-priority Slack notifications to field representatives, initiating follow-up steps in seconds.",
    challenges: "Handling concurrent, unstructured incoming streams with varying formats without dropping transactions. We solved this by implementing a Redis-based message queue ahead of the FastAPI router, ensuring all queries are ingested asynchronously and processed sequentially with absolute reliability.",
    results: "Within the first 90 days of launching, lead response times dropped from 4.5 hours to 22 seconds on average. Admin coordination overhead was cut by 60%, allowing the client to recover their entire custom software investment in the first quarter.",
    whatILearned: "Engineering reliable business systems requires prioritizing fault-tolerance and asynchronous retry boundaries over complex monolithic features. Keeping schemas normalized and operations decoupled was key.",
    metrics: "99.98% Processing Success Rate",
    roi: "10x Dev Cost Recovered in Q1",
    techs: ["Next.js", "FastAPI", "n8n", "PostgreSQL", "Redis"],
    role: "Lead Systems Engineer",
    color: "#E5A158",
  },
  "facultypulse": {
    id: "facultypulse",
    title: "FacultyPulse",
    subtitle: "Academic Research LXP",
    nextId: "hope-platform",
    nextTitle: "H.O.P.E. Platform",
    overview: "FacultyPulse is a knowledge intelligence platform that aggregates academic citation structures, indexes scholarly outputs from public archives, and maps complex researcher nodes to match funding opportunities.",
    problem: "Academic research institutes faced severe difficulties mapping cross-departmental collaborations and identifying domain experts for private grants. Traditional scholarly databases were slow, siloed, and lacked semantic graphing relations.",
    solution: "We developed a semantic citation mapping system. Inbound researcher publications are parsed using Gemini AI models to extract key concepts, domains, and research relationships. These nodes are committed to a Neo4j graph database, where research pathways are queried, indexed, and made searchable using vector databases.",
    challenges: "Mapping millions of citation records and performing deep traversal queries in real-time caused heavy performance degradation. We resolved this by building customized Cypher queries and indexing vector embeddings of publications, reducing query latency by over 80%.",
    results: "Over 20,000 academic researchers were successfully indexed and semantically mapped. The institution achieved an 85% reduction in time-to-discovery when matching qualified researchers with incoming project grants.",
    whatILearned: "When working with highly data-connected systems, graph databases like Neo4j provide orders of magnitude higher clarity and performance than attempting complex multi-table joins in traditional SQL.",
    metrics: "20,000+ Researchers Graphed",
    roi: "85% Acceleration in Discovery",
    techs: ["React", "Python", "Neo4j", "Gemini AI", "FastAPI"],
    role: "Full Stack AI Developer",
    color: "#3B82F6",
  },
  "hope-platform": {
    id: "hope-platform",
    title: "H.O.P.E. Platform",
    subtitle: "Clinical Intake Orchestrator",
    nextId: "businessos-core",
    nextTitle: "BusinessOS Core",
    overview: "H.O.P.E. Platform is a HIPAA-compliant voice and web orchestration portal built for dental clinics to manage client onboarding, intake records validation, and scheduling without human intervention.",
    problem: "Dental clinics were experiencing a 25% call drop rate during peak operational hours. Patients trying to book intakes or modify bookings were left stranded on hold, leading to scheduling inefficiencies and lost clinic revenue.",
    solution: "We engineered custom AI Voice Receptionists using Twilio Voice APIs and FastAPI. The agent greets patients, collects intake info, checks real-time database calendars, and commits bookings. The system processes records through an AWS HIPAA-safe cloud database before dispatching webhook confirmations.",
    challenges: "Ensuring zero latency in voice transcription while maintaining strict compliance with HIPAA security rules for patient health data. We solved this by using secure WebSocket streams and encrypting all transit data before it reached the Twilio and database layer.",
    results: "Achieved 99.9% booking queue availability. The clinic recorded a 40% increase in patient bookings, and front desk representatives were freed to focus entirely on in-clinic patient care.",
    whatILearned: "Building healthcare solutions requires security-first system architectures. Designing isolated networks, encryption at rest/transit, and strict access controls is not optional—it's the core feature.",
    metrics: "99.9% Booking Queue Availability",
    roi: "40% Booking Increase",
    techs: ["Next.js", "AWS", "FastAPI", "Twilio AI", "PostgreSQL"],
    role: "Core Platform Architect",
    color: "#E5A158",
  },
};

const FALLBACK_SKILLS = [
  {
    category: "Frontend",
    icon: "Globe",
    description: "Building responsive, sub-100ms web applications with strict types.",
    skills: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    color: "blue",
  },
  {
    category: "Backend",
    icon: "Server",
    description: "Developing robust data pipelines and low-latency API architectures.",
    skills: ["FastAPI", "Python", "PostgreSQL", "Neo4j"],
    color: "copper",
  },
  {
    category: "AI",
    icon: "BrainCircuit",
    description: "Integrating multi-modal intelligence for sorting and extracting.",
    skills: ["Gemini AI", "Vector search", "Embeddings", "LLM Reasoning"],
    color: "blue",
  },
  {
    category: "Automation",
    icon: "GitMerge",
    description: "Connecting discrete systems and eliminating manual back-office tasks.",
    skills: ["n8n workflows", "Webhooks sync", "Event listeners", "Cron queues"],
    color: "copper",
  },
  {
    category: "Cloud",
    icon: "Cloud",
    description: "Architecting secure hosting infrastructure and fast data routing.",
    skills: ["AWS networks", "Docker containers", "Vercel deployments", "Cloudflare DNS"],
    color: "blue",
  },
  {
    category: "Design",
    icon: "Palette",
    description: "Crafting modern design layouts that emphasize clarity over clutter.",
    skills: ["UI Systems", "Typography weight", "Figma layouts", "Framer Motion"],
    color: "copper",
  },
];

const FALLBACK_TIMELINE = [
  { year: "2021", category: "Education", title: "BSc in Computer Science", subtitle: "ETH Zurich / Remote Program", details: "Focused on distributed systems database architectures, systems engineering, and advanced web technologies.", icon: "GraduationCap" },
  { year: "2022", category: "Internships", title: "Systems Engineer Intern", subtitle: "Helix Tech Labs", details: "Architected custom API orchestration tools and automated integration test pipelines, cutting deployment cycle delays by 15%.", icon: "Briefcase" },
  { year: "2023", category: "Certificates", title: "AWS Certified Solutions Architect", subtitle: "Amazon Web Services", details: "Validated professional expertise in building scalable, secure, and resilient cloud infrastructures.", icon: "ShieldCheck" },
  { year: "2024", category: "Projects", title: "Launched BusinessOS Core v1", subtitle: "Operational Automation Suite", details: "Engineered and deployed the first iteration of the autonomous lead processing engine, onboarding 3 corporate clients.", icon: "Code" },
  { year: "2025", category: "Achievements", title: "Global Tech Innovation Award", subtitle: "Zurich Automation Summit", details: "Awarded first place for designing a low-latency patient scheduling voice agent framework (H.O.P.E. Precursor).", icon: "Award" },
];

const FALLBACK_PROCESS = [
  { name: "Discover", duration: "Week 1", description: "We audit your operational bottlenecks and find key automation triggers.", icon: "Search" },
  { name: "Plan", duration: "Week 2", description: "We design data pipelines, schemas, and specify the optimal technology stack.", icon: "Compass" },
  { name: "Design", duration: "Weeks 3-4", description: "We draft clean wireframes and prototype smooth, accessible interfaces.", icon: "Palette" },
  { name: "Build", duration: "Weeks 5-8", description: "We write strict, secure codebases, integrate APIs, and custom model logic.", icon: "Code" },
  { name: "Test", duration: "Week 9", description: "We execute end-to-end trials and security checks to hit perfect speed scores.", icon: "CheckCircle" },
  { name: "Launch", duration: "Week 10+", description: "We host your product in secure staging environments and route live keys.", icon: "Rocket" },
];

export async function getProjects() {
  try {
    const res = await fetch(`${API_BASE_URL}/projects`, { next: { revalidate: 60 } });
    if (!res.ok) throw new Error("Failed to fetch projects from API");
    return await res.json();
  } catch (err) {
    console.warn("Backend offline. Using local static fallback projects.", err);
    return FALLBACK_PROJECTS;
  }
}

export async function getCaseStudy(slug: string) {
  try {
    const res = await fetch(`${API_BASE_URL}/case-studies/${slug}`, { next: { revalidate: 60 } });
    if (!res.ok) throw new Error("Failed to fetch case study from API");
    return await res.json();
  } catch (err) {
    console.warn(`Backend offline. Using local static fallback case study for slug: ${slug}`, err);
    return FALLBACK_CASE_STUDIES[slug] || FALLBACK_CASE_STUDIES["businessos-core"];
  }
}

export async function getSkills() {
  try {
    const res = await fetch(`${API_BASE_URL}/skills`, { next: { revalidate: 60 } });
    if (!res.ok) throw new Error("Failed to fetch skills from API");
    return await res.json();
  } catch (err) {
    console.warn("Backend offline. Using local static fallback skills.", err);
    return FALLBACK_SKILLS;
  }
}

export async function getTimeline() {
  try {
    const res = await fetch(`${API_BASE_URL}/timeline`, { next: { revalidate: 60 } });
    if (!res.ok) throw new Error("Failed to fetch timeline from API");
    return await res.json();
  } catch (err) {
    console.warn("Backend offline. Using local static fallback timeline.", err);
    return FALLBACK_TIMELINE;
  }
}

export async function submitContact(data: { name: string; email: string; budget: string; details: string }) {
  try {
    const res = await fetch(`${API_BASE_URL}/contact`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      throw new Error(errData.error || "Failed to submit contact request");
    }
    return await res.json();
  } catch (err: any) {
    console.error("API submission error:", err);
    throw err;
  }
}
