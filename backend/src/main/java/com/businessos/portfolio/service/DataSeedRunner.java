package com.businessos.portfolio.service;

import com.businessos.portfolio.model.*;
import com.businessos.portfolio.repository.*;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.*;

@Component
public class DataSeedRunner implements CommandLineRunner {

    private final UserRepository userRepository;
    private final ProjectRepository projectRepository;
    private final CaseStudyRepository caseStudyRepository;
    private final SkillRepository skillRepository;
    private final MilestoneRepository milestoneRepository;
    private final SettingRepository settingRepository;
    private final PasswordEncoder passwordEncoder;

    @Value("${app.admin.default-username}")
    private String defaultUsername;

    @Value("${app.admin.default-password}")
    private String defaultPassword;

    public DataSeedRunner(
            UserRepository userRepository,
            ProjectRepository projectRepository,
            CaseStudyRepository caseStudyRepository,
            SkillRepository skillRepository,
            MilestoneRepository milestoneRepository,
            SettingRepository settingRepository,
            PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.projectRepository = projectRepository;
        this.caseStudyRepository = caseStudyRepository;
        this.skillRepository = skillRepository;
        this.milestoneRepository = milestoneRepository;
        this.settingRepository = settingRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) throws Exception {
        seedAdminUser();
        seedSettings();
        seedSkills();
        seedTimeline();
        seedProjectsAndCaseStudies();
    }

    private void seedAdminUser() {
        if (userRepository.findByUsername(defaultUsername).isEmpty()) {
            User admin = User.builder()
                    .username(defaultUsername)
                    .password(passwordEncoder.encode(defaultPassword))
                    .roles(Set.of("ROLE_ADMIN"))
                    .build();
            userRepository.save(admin);
            System.out.println("Seeded Default Admin User: " + defaultUsername);
        }
    }

    private void seedSettings() {
        if (settingRepository.findAll().isEmpty()) {
            Map<String, String> socials = new HashMap<>();
            socials.put("github", "https://github.com/businessos");
            socials.put("linkedin", "https://linkedin.com");
            
            Map<String, String> contact = new HashMap<>();
            contact.put("email", "engineering@businessos.ai");
            contact.put("locations", "Zurich • San Francisco");

            Setting setting = Setting.builder()
                    .websiteTitle("BusinessOS — Intelligent Business Engineering")
                    .seoDescription("We don't sell websites. We engineer intelligent businesses.")
                    .socialLinks(socials)
                    .contactInfo(contact)
                    .footerText("© BusinessOS. All rights reserved.")
                    .resumeUrl("#")
                    .build();
            settingRepository.save(setting);
            System.out.println("Seeded Default Website Settings");
        }
    }

    private void seedSkills() {
        if (skillRepository.findAll().isEmpty()) {
            List<Skill> skills = List.of(
                Skill.builder().category("Frontend").icon("Globe").description("Building responsive, sub-100ms web applications with strict types.").skills(List.of("Next.js", "React", "TypeScript", "Tailwind CSS")).color("blue").order(0).build(),
                Skill.builder().category("Backend").icon("Server").description("Developing robust data pipelines and low-latency API architectures.").skills(List.of("FastAPI", "Python", "PostgreSQL", "Neo4j")).color("copper").order(1).build(),
                Skill.builder().category("AI").icon("BrainCircuit").description("Integrating multi-modal intelligence for sorting and extracting.").skills(List.of("Gemini AI", "Vector search", "Embeddings", "LLM Reasoning")).color("blue").order(2).build(),
                Skill.builder().category("Automation").icon("GitMerge").description("Connecting discrete systems and eliminating manual back-office tasks.").skills(List.of("n8n workflows", "Webhooks sync", "Event listeners", "Cron queues")).color("copper").order(3).build(),
                Skill.builder().category("Cloud").icon("Cloud").description("Architecting secure hosting infrastructure and fast data routing.").skills(List.of("AWS networks", "Docker containers", "Vercel deployments", "Cloudflare DNS")).color("blue").order(4).build(),
                Skill.builder().category("Design").icon("Palette").description("Crafting modern design layouts that emphasize clarity over clutter.").skills(List.of("UI Systems", "Typography weight", "Figma layouts", "Framer Motion")).color("copper").order(5).build()
            );
            skillRepository.saveAll(skills);
            System.out.println("Seeded Default Skills Collection");
        }
    }

    private void seedTimeline() {
        if (milestoneRepository.findAll().isEmpty()) {
            List<Milestone> milestones = List.of(
                Milestone.builder().year("2021").category("Education").title("BSc in Computer Science").subtitle("ETH Zurich / Remote Program").details("Focused on distributed systems database architectures, systems engineering, and advanced web technologies.").icon("GraduationCap").order(0).build(),
                Milestone.builder().year("2022").category("Internships").title("Systems Engineer Intern").subtitle("Helix Tech Labs").details("Architected custom API orchestration tools and automated integration test pipelines, cutting deployment cycle delays by 15%.").icon("Briefcase").order(1).build(),
                Milestone.builder().year("2023").category("Certificates").title("AWS Certified Solutions Architect").subtitle("Amazon Web Services").details("Validated professional expertise in building scalable, secure, and resilient cloud infrastructures.").icon("ShieldCheck").order(2).build(),
                Milestone.builder().year("2024").category("Projects").title("Launched BusinessOS Core v1").subtitle("Operational Automation Suite").details("Engineered and deployed the first iteration of the autonomous lead processing engine, onboarding 3 corporate clients.").icon("Code").order(3).build(),
                Milestone.builder().year("2025").category("Achievements").title("Global Tech Innovation Award").subtitle("Zurich Automation Summit").details("Awarded first place for designing a low-latency patient scheduling voice agent framework (H.O.P.E. Precursor).").icon("Award").order(4).build()
            );
            milestoneRepository.saveAll(milestones);
            System.out.println("Seeded Default Timeline Milestones");
        }
    }

    private void seedProjectsAndCaseStudies() {
        if (projectRepository.findAll().isEmpty()) {
            // Project 1: BusinessOS Core
            Project core = Project.builder()
                    .title("BusinessOS Core")
                    .slug("businessos-core")
                    .subtitle("Autonomous Operations Engine")
                    .shortDescription("Automated inquiry processing, routing pipelines, and transaction mapping on autopilot.")
                    .longDescription("BusinessOS Core was designed to automate standard operational bottlenecks. We engineered a centralized event router that processes inbound customer queries, syncs records to localized PostgreSQL databases, validates credentials, and dispatches real-time operations commands on autopilot.")
                    .heroImage("/projects/core-hero.jpg")
                    .technologies(List.of("Next.js", "FastAPI", "n8n", "PostgreSQL", "Redis"))
                    .githubUrl("https://github.com/businessos")
                    .liveDemoUrl("https://businessos.ai")
                    .status("Active")
                    .category("Automation")
                    .featured(true)
                    .order(0)
                    .role("Lead Systems Engineer")
                    .metrics("99.98% Processing Success Rate")
                    .roi("10x Dev Cost Recovered in Q1")
                    .timeline("8 Weeks")
                    .createdDate(new Date())
                    .updatedDate(new Date())
                    .build();
            projectRepository.save(core);

            CaseStudy coreCs = CaseStudy.builder()
                    .projectId(core.getId())
                    .projectSlug(core.getSlug())
                    .overview("BusinessOS Core was designed to automate standard operational bottlenecks. We engineered a centralized event router that processes inbound customer queries, syncs records to localized PostgreSQL databases, validates credentials, and dispatches real-time operations commands on autopilot.")
                    .problem("A growing logistics and consulting firm was losing up to 30% of sales opportunities due to manual lead triage delays. Inbound queries were routed to generic shared inboxes, where staff had to manually query legacy software systems to find customer record histories and match pricing models.")
                    .solution("We designed an asynchronous pipeline using FastAPI and n8n workflow nodes. Inbound queries are instantly formatted by a semantic parsing queue. The data is mapped against structured PostgreSQL indexes to fetch history. If validated, the pipeline automatically generates quotes, saves them to DB state, and dispatches high-priority Slack notifications to field representatives, initiating follow-up steps in seconds.")
                    .howItWorks("Inbound lead triggers FastAPI router -> formats data -> maps records -> saves quote -> alerts slack.")
                    .architecture("Redis message queue -> FastAPI handler -> PostgreSQL indexes -> n8n dispatcher")
                    .challenges("Handling concurrent, unstructured incoming streams with varying formats without dropping transactions. We solved this by implementing a Redis-based message queue ahead of the FastAPI router, ensuring all queries are ingested asynchronously and processed sequentially with absolute reliability.")
                    .results("Within the first 90 days of launching, lead response times dropped from 4.5 hours to 22 seconds on average. Admin coordination overhead was cut by 60%, allowing the client to recover their entire custom software investment in the first quarter.")
                    .lessonsLearned("Engineering reliable business systems requires prioritizing fault-tolerance and asynchronous retry boundaries over complex monolithic features. Keeping schemas normalized and operations decoupled was key.")
                    .build();
            caseStudyRepository.save(coreCs);

            // Project 2: FacultyPulse
            Project pulse = Project.builder()
                    .title("FacultyPulse")
                    .slug("facultypulse")
                    .subtitle("Academic Research LXP")
                    .shortDescription("Semantic citation graphing and research intelligence vectors for high-yield discovery.")
                    .longDescription("FacultyPulse is a knowledge intelligence platform that aggregates academic citation structures, indexes scholarly outputs from public archives, and maps complex researcher nodes to match funding opportunities.")
                    .heroImage("/projects/pulse-hero.jpg")
                    .technologies(List.of("React", "Python", "Neo4j", "Gemini AI", "FastAPI"))
                    .githubUrl("https://github.com/businessos")
                    .liveDemoUrl("https://facultypulse.ai")
                    .status("Active")
                    .category("Research")
                    .featured(true)
                    .order(1)
                    .role("Full Stack AI Developer")
                    .metrics("20,000+ Researchers Graphed")
                    .roi("85% Acceleration in Discovery")
                    .timeline("12 Weeks")
                    .createdDate(new Date())
                    .updatedDate(new Date())
                    .build();
            projectRepository.save(pulse);

            CaseStudy pulseCs = CaseStudy.builder()
                    .projectId(pulse.getId())
                    .projectSlug(pulse.getSlug())
                    .overview("FacultyPulse is a knowledge intelligence platform that aggregates academic citation structures, indexes scholarly outputs from public archives, and maps complex researcher nodes to match funding opportunities.")
                    .problem("Academic research institutes faced severe difficulties mapping cross-departmental collaborations and identifying domain experts for private grants. Traditional scholarly databases were slow, siloed, and lacked semantic graphing relations.")
                    .solution("We developed a semantic citation mapping system. Inbound researcher publications are parsed using Gemini AI models to extract key concepts, domains, and research relationships. These nodes are committed to a Neo4j graph database, where research pathways are queried, indexed, and made searchable using vector databases.")
                    .howItWorks("Researcher submits queries -> semantic parsing finds domains -> populates Neo4j citation graph -> returns results.")
                    .architecture("FastAPI backend -> Neo4j indexing -> Gemini Vector embedding model -> UI mapping dashboard")
                    .challenges("Mapping millions of citation records and performing deep traversal queries in real-time caused heavy performance degradation. We resolved this by building customized Cypher queries and indexing vector embeddings of publications, reducing query latency by over 80%.")
                    .results("Over 20,000 academic researchers were successfully indexed and semantically mapped. The institution achieved an 85% reduction in time-to-discovery when matching qualified researchers with incoming project grants.")
                    .lessonsLearned("When working with highly connected data, graph databases like Neo4j provide orders of magnitude higher clarity and performance than attempting complex multi-table joins in traditional SQL.")
                    .build();
            caseStudyRepository.save(pulseCs);

            // Project 3: H.O.P.E. Platform
            Project hope = Project.builder()
                    .title("H.O.P.E. Platform")
                    .slug("hope-platform")
                    .subtitle("Clinical Intake Orchestrator")
                    .shortDescription("HIPAA-compliant custom AI voice receptionists and live database scheduling sync.")
                    .longDescription("H.O.P.E. Platform is a HIPAA-compliant voice and web orchestration portal built for dental clinics to manage client onboarding, intake records validation, and scheduling without human intervention.")
                    .heroImage("/projects/hope-hero.jpg")
                    .technologies(List.of("Next.js", "AWS", "FastAPI", "Twilio AI", "PostgreSQL"))
                    .githubUrl("https://github.com/businessos")
                    .liveDemoUrl("https://hopeclinic.com")
                    .status("Active")
                    .category("Healthcare")
                    .featured(true)
                    .order(2)
                    .role("Core Platform Architect")
                    .metrics("99.9% Booking Queue Availability")
                    .roi("40% Booking Increase")
                    .timeline("10 Weeks")
                    .createdDate(new Date())
                    .updatedDate(new Date())
                    .build();
            projectRepository.save(hope);

            CaseStudy hopeCs = CaseStudy.builder()
                    .projectId(hope.getId())
                    .projectSlug(hope.getSlug())
                    .overview("H.O.P.E. Platform is a HIPAA-compliant voice and web orchestration portal built for dental clinics to manage client onboarding, intake records validation, and scheduling without human intervention.")
                    .problem("Dental clinics were experiencing a 25% call drop rate during peak operational hours. Patients trying to book intakes or modify bookings were left stranded on hold, leading to scheduling inefficiencies and lost clinic revenue.")
                    .solution("We engineered custom AI Voice Receptionists using Twilio Voice APIs and FastAPI. The agent greets patients, collects intake info, checks real-time database calendars, and commits bookings. The system processes records through an AWS HIPAA-safe cloud database before dispatching webhook confirmations.")
                    .howItWorks("Call rings -> Twilio WebSocket stream -> FastAPI maps intent -> records schedule -> hooks database.")
                    .architecture("AWS Cloud -> Twilio voice stream -> secure validation APIs -> scheduling system DB")
                    .challenges("Ensuring zero latency in voice transcription while maintaining strict compliance with HIPAA security rules for patient health data. We solved this by using secure WebSocket streams and encrypting all transit data before it reached the Twilio and database layer.")
                    .results("Achieved 99.9% booking queue availability. The clinic recorded a 40% increase in patient bookings, and front desk representatives were freed to focus entirely on in-clinic patient care.")
                    .lessonsLearned("Building healthcare solutions requires security-first system architectures. Designing isolated networks, encryption at rest/transit, and strict access controls is not optional—it's the core feature.")
                    .build();
            caseStudyRepository.save(hopeCs);

            System.out.println("Seeded Default Projects and Case Studies");
        }
    }
}
