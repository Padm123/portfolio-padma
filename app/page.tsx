export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* NAVBAR */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="text-teal-600 font-extrabold text-lg tracking-[0.2em]">
            PY
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-800">
            <a href="#about" className="hover:text-teal-600 transition">
              About
            </a>
            <a href="#experience" className="hover:text-teal-600 transition">
              Experience
            </a>
            <a href="#skills" className="hover:text-teal-600 transition">
              Skills
            </a>
            <a href="#projects" className="hover:text-teal-600 transition">
              Projects
            </a>
            <a href="#education" className="hover:text-teal-600 transition">
              Education
            </a>
            <a href="#contact" className="hover:text-teal-600 transition">
              Contact
            </a>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        {/* HERO */}
        <section className="bg-gradient-to-br from-sky-50 via-white to-amber-50">
          <div className="max-w-6xl mx-auto px-4 py-16 md:py-20">
            <div className="inline-flex px-4 py-1 rounded-full bg-teal-50 text-xs font-semibold tracking-[0.2em] text-teal-700 mb-5">
              FULL STACK JAVA & PYTHON DEVELOPER
            </div>

            <h1 className="text-3.5xl md:text-5xl font-extrabold text-slate-900 leading-tight mb-4">
              Hi, I&apos;m{" "}
              <span className="text-teal-600">Padma Yamapuram</span>
            </h1>

            <p className="text-base md:text-lg text-slate-600 max-w-2xl mb-8">
              Building scalable, secure, and intelligent enterprise applications
              with{" "}
              <span className="font-semibold text-teal-700">Spring Boot</span>,{" "}
              <span className="font-semibold text-teal-700">React</span>, and{" "}
              <span className="font-semibold text-amber-600">
                AI-driven integrations
              </span>{" "}
              using OpenAI, LangChain4j, and cloud-native architectures.
            </p>

            <div className="flex flex-wrap gap-3 mb-6">
              <a
                href="/Padma_Full_Stack_Developer.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-slate-900 text-white px-5 py-2.5 text-sm font-semibold shadow-lg hover:bg-slate-950 transition"
              >
                <span>⬇</span>
                <span>Download Resume</span>
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 hover:bg-slate-50 transition"
              >
                Get In Touch →
              </a>
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 hover:bg-slate-50 transition"
              >
                View My Work
              </a>
            </div>

            <div className="flex flex-wrap gap-4 text-xs text-slate-500">
              <span>📍 Overland Park, Kansas, USA</span>
              <span>📧 padma0485y@gmail.com</span>
              <a
                href="https://www.linkedin.com/in/ypadma-reddy-0a5350153/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-teal-700 font-semibold"
              >
                ↗ LinkedIn Profile
              </a>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section
          id="about"
          className="bg-slate-50 border-t border-slate-100 py-16"
        >
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 mb-2">
              About <span className="text-teal-600">Me</span>
            </h2>
            <p className="text-sm md:text-base text-slate-500 mb-8">
              Passionate about transforming ideas into reliable, intelligent
              software systems.
            </p>

            <div className="grid md:grid-cols-[minmax(0,2fr)_minmax(0,1.8fr)] gap-8">
              <div className="space-y-4 text-sm md:text-base text-slate-700">
                <p>
                  I&apos;m a{" "}
                  <span className="font-semibold text-teal-700">
                    Full Stack Java & Python Developer
                  </span>{" "}
                  with 4+ years of experience designing and building
                  enterprise-grade microservices, cloud-native systems, and AI
                  powered backend services. I currently work at{" "}
                  <span className="font-semibold">Abbott</span> in the internal
                  healthcare division.
                </p>
                <p>
                  My work spans Java, Spring Boot, Spring Cloud, React, and
                  Angular on top of AWS. I enjoy modernizing legacy
                  applications, implementing secure APIs, and building
                  cloud-first solutions that improve performance, reliability,
                  and user experience.
                </p>
                <p>
                  I&apos;m especially interested in{" "}
                  <span className="font-semibold text-amber-600">
                    AI integration
                  </span>
                  : using OpenAI, LangChain4j, and vector search to build
                  knowledge assistants, semantic search, and intelligent
                  automation for engineering and business teams.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-white shadow-md p-4">
                  <div className="text-lg mb-1">{"</>"}</div>
                  <h3 className="font-semibold text-slate-900 mb-1 text-sm">
                    Full Stack Expertise
                  </h3>
                  <p className="text-xs text-slate-600">
                    Building end-to-end solutions with Java, Python, Spring
                    Boot, React, and Angular for healthcare and enterprise
                    platforms.
                  </p>
                </div>
                <div className="rounded-2xl bg-white shadow-md p-4">
                  <div className="text-lg mb-1">🧠</div>
                  <h3 className="font-semibold text-slate-900 mb-1 text-sm">
                    AI Integration
                  </h3>
                  <p className="text-xs text-slate-600">
                    Integrating OpenAI, LangChain4j, and vector search into
                    microservices to enable chatbots, semantic search, and
                    intelligent support tools.
                  </p>
                </div>
                <div className="rounded-2xl bg-white shadow-md p-4">
                  <div className="text-lg mb-1">☁</div>
                  <h3 className="font-semibold text-slate-900 mb-1 text-sm">
                    Cloud Native
                  </h3>
                  <p className="text-xs text-slate-600">
                    Designing and deploying distributed systems on AWS with EKS,
                    S3, RDS, and event-driven patterns using Kafka and RabbitMQ.
                  </p>
                </div>
                <div className="rounded-2xl bg-white shadow-md p-4">
                  <div className="text-lg mb-1">🚀</div>
                  <h3 className="font-semibold text-slate-900 mb-1 text-sm">
                    DevOps Automation
                  </h3>
                  <p className="text-xs text-slate-600">
                    Implementing CI/CD with Jenkins, Docker, Kubernetes, and
                    Terraform to speed up releases and improve reliability.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="experience" className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 mb-2">
              Professional <span className="text-teal-600">Experience</span>
            </h2>
            <p className="text-sm md:text-base text-slate-500 mb-8">
              Building innovative solutions at healthcare and enterprise
              organizations.
            </p>

            <div className="space-y-6">
              {/* Abbott */}
              <article className="rounded-2xl bg-white shadow-md p-5 md:p-6 border border-slate-100">
                <header className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 mb-3">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <span className="font-semibold text-teal-700">
                        Abbott Laboratories
                      </span>
                      <span>•</span>
                      <span>USA – Internal Healthcare Division</span>
                    </div>
                    <h3 className="text-sm md:text-base font-semibold text-slate-900 mt-1">
                      Full Stack Java & Python Developer
                    </h3>
                  </div>
                  <div className="text-xs text-slate-500">
                    Jun 2023 – Present
                  </div>
                </header>
                <ul className="list-disc list-inside text-xs md:text-sm text-slate-700 space-y-1.5">
                  <li>
                    Modernized a legacy monolithic platform into Spring Boot
                    microservices with React front-end, improving release speed
                    by ~40%.
                  </li>
                  <li>
                    Designed and implemented secure REST and GraphQL APIs using
                    Spring Security, OAuth2, and JWT.
                  </li>
                  <li>
                    Integrated an AI-driven assistant using OpenAI API and
                    LangChain4j for internal knowledge retrieval and support,
                    boosting productivity by ~25%.
                  </li>
                  <li>
                    Deployed microservices to AWS EKS with Terraform and Jenkins
                    pipelines, improving scalability and deployment reliability.
                  </li>
                  <li>
                    Implemented Kafka and RabbitMQ for event-based processing
                    and notifications in critical workflows.
                  </li>
                  <li>
                    Created Python Flask services for data validation and
                    scheduled automation, streamlining internal processes.
                  </li>
                </ul>
              </article>

              {/* Cognizant */}
              <article className="rounded-2xl bg-white shadow-md p-5 md:p-6 border border-slate-100">
                <header className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 mb-3">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <span className="font-semibold text-teal-700">
                        Cognizant Technology Solutions
                      </span>
                      <span>•</span>
                      <span>India</span>
                    </div>
                    <h3 className="text-sm md:text-base font-semibold text-slate-900 mt-1">
                      Java & Python Developer
                    </h3>
                  </div>
                  <div className="text-xs text-slate-500">
                    Dec 2020 – Dec 2022
                  </div>
                </header>
                <ul className="list-disc list-inside text-xs md:text-sm text-slate-700 space-y-1.5">
                  <li>
                    Developed enterprise-grade modules using Spring Boot and
                    Angular, improving system stability and load times.
                  </li>
                  <li>
                    Built microservices with Spring Data JPA and Hibernate
                    integrated with Oracle and MySQL databases.
                  </li>
                  <li>
                    Implemented secure authentication with Spring Security and
                    JWT for role-based access control.
                  </li>
                  <li>
                    Automated data processing and integrations using Python
                    (Flask + Pandas) for cross-system communication.
                  </li>
                  <li>
                    Set up CI/CD pipelines using Jenkins and Docker to reduce
                    manual deployment steps by ~40%.
                  </li>
                  <li>
                    Implemented logging and monitoring with Log4j and Kibana to
                    improve observability and root-cause analysis.
                  </li>
                </ul>
              </article>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="py-16 bg-slate-50">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 mb-2">
              Technical <span className="text-teal-600">Skills</span>
            </h2>
            <p className="text-sm md:text-base text-slate-500 mb-8">
              A comprehensive toolkit for building modern, intelligent
              applications.
            </p>

            <div className="grid md:grid-cols-2 gap-5">
              <div className="rounded-2xl bg-white shadow-md p-5">
                <h3 className="font-semibold text-slate-900 mb-3 text-sm">
                  Frontend &amp; Backend
                </h3>
                <div className="flex flex-wrap gap-2 text-[11px]">
                  {[
                    "Java (8–17)",
                    "Python",
                    "Spring Boot",
                    "Spring Cloud",
                    "Spring Security",
                    "Hibernate",
                    "React.js",
                    "Angular (2–17)",
                    "Node.js",
                    "Express.js",
                    "JavaScript (ES6+)",
                    "TypeScript",
                  ].map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 rounded-full bg-sky-50 text-sky-800 font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl bg-white shadow-md p-5">
                <h3 className="font-semibold text-slate-900 mb-3 text-sm">
                  AI &amp; Intelligent Automation
                </h3>
                <div className="flex flex-wrap gap-2 text-[11px]">
                  {[
                    "Python",
                    "OpenAI API",
                    "LangChain / LangChain4j",
                    "Vector Databases (MongoDB Atlas, Pinecone)",
                    "RAG Pipelines",
                    "Semantic Search",
                    "Prompt Engineering Basics",
                  ].map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 rounded-full bg-amber-50 text-amber-800 font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl bg-white shadow-md p-5">
                <h3 className="font-semibold text-slate-900 mb-3 text-sm">
                  Cloud &amp; DevOps
                </h3>
                <div className="flex flex-wrap gap-2 text-[11px]">
                  {[
                    "Python",
                    "AWS (EC2, S3, RDS, Lambda, SQS, CloudWatch)",
                    "Azure (App Services, Blob, SQL DB)",
                    "Docker",
                    "Kubernetes (EKS, OpenShift)",
                    "Terraform",
                    "Ansible",
                    "Jenkins",
                    "GitLab CI/CD",
                  ].map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl bg-white shadow-md p-5">
                <h3 className="font-semibold text-slate-900 mb-3 text-sm">
                  Data, Messaging &amp; Tooling
                </h3>
                <div className="flex flex-wrap gap-2 text-[11px]">
                  {[
                    "Python",
                    "PostgreSQL",
                    "MySQL",
                    "Oracle 12c",
                    "MongoDB",
                    "Cassandra",
                    "Redis",
                    "Kafka",
                    "RabbitMQ",
                    "JUnit",
                    "Mockito",
                    "Postman",
                    "Swagger",
                    "Git",
                    "GitHub",
                    "GitLab",
                    "JIRA",
                  ].map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 rounded-full bg-slate-50 text-slate-800 font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 mb-2">
              Featured <span className="text-teal-600">Projects</span>
            </h2>
            <p className="text-sm md:text-base text-slate-500 mb-8">
              Delivering impactful solutions with measurable results.
            </p>

            <div className="grid md:grid-cols-3 gap-5">
              <article className="rounded-2xl bg-white shadow-md p-5 border border-slate-100">
                <h3 className="font-semibold text-slate-900 mb-1 text-sm">
                  AI-Powered Healthcare Chatbot
                </h3>
                <p className="text-xs text-amber-600 font-semibold mb-1">
                  Abbott – Internal Healthcare
                </p>
                <p className="text-xs text-slate-700 mb-2">
                  Integrated an intelligent chatbot that enables clinicians and
                  internal users to ask natural language questions and get fast
                  answers from documentation and knowledge bases.
                </p>
                <p className="text-[11px] text-teal-700 font-semibold mb-1">
                  Impact:
                </p>
                <ul className="list-disc list-inside text-[11px] text-slate-700 mb-3 space-y-1">
                  <li>~35% improvement in information retrieval accuracy.</li>
                  <li>
                    Reduced manual lookup time with AI-driven semantic search.
                  </li>
                </ul>
                <div className="flex flex-wrap gap-1.5 text-[10px]">
                  {[
                    "Python",
                    "OpenAI API",
                    "LangChain4j",
                    "Spring Boot",
                    "React",
                    "MongoDB Atlas Vector Search",
                  ].map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 rounded-full bg-sky-50 text-sky-800 font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>

              <article className="rounded-2xl bg-white shadow-md p-5 border border-slate-100">
                <h3 className="font-semibold text-slate-900 mb-1 text-sm">
                  Healthcare Portal Modernization
                </h3>
                <p className="text-xs text-amber-600 font-semibold mb-1">
                  Abbott
                </p>
                <p className="text-xs text-slate-700 mb-2">
                  Migrated legacy modules to Spring Boot microservices and
                  modernized the front-end using React for internal healthcare
                  workflows.
                </p>
                <p className="text-[11px] text-teal-700 font-semibold mb-1">
                  Impact:
                </p>
                <ul className="list-disc list-inside text-[11px] text-slate-700 mb-3 space-y-1">
                  <li>~40% improvement in release speed and flexibility.</li>
                  <li>Improved uptime and easier feature rollouts.</li>
                </ul>
                <div className="flex flex-wrap gap-1.5 text-[10px]">
                  {[
                    "Python",
                    "Java",
                    "Spring Boot",
                    "React",
                    "AWS EKS",
                    "Terraform",
                    "Jenkins",
                  ].map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 rounded-full bg-emerald-50 text-emerald-800 font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>

              <article className="rounded-2xl bg-white shadow-md p-5 border border-slate-100">
                <h3 className="font-semibold text-slate-900 mb-1 text-sm">
                  Internal Analytics Dashboard
                </h3>
                <p className="text-xs text-amber-600 font-semibold mb-1">
                  Cognizant
                </p>
                <p className="text-xs text-slate-700 mb-2">
                  Built a Spring Boot + React analytics dashboard with a Python
                  Flask backend to aggregate KPIs and operational metrics across
                  services.
                </p>
                <p className="text-[11px] text-teal-700 font-semibold mb-1">
                  Impact:
                </p>
                <ul className="list-disc list-inside text-[11px] text-slate-700 mb-3 space-y-1">
                  <li>Improved visibility into system performance.</li>
                  <li>
                    Reduced manual reporting through automated data aggregation.
                  </li>
                </ul>
                <div className="flex flex-wrap gap-1.5 text-[10px]">
                  {[
                    "Python",
                    "Spring Boot",
                    "React",
                    "Flask",
                    "PostgreSQL",
                    "Docker",
                  ].map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 rounded-full bg-slate-50 text-slate-800 font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* EDUCATION */}
        <section id="education" className="py-16 bg-slate-50">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 mb-2">
              <span className="text-teal-600">Education</span>
            </h2>
            <p className="text-sm md:text-base text-slate-500 mb-8">
              Academic foundation supporting practical engineering experience.
            </p>

            <div className="grid md:grid-cols-3 gap-5">
              <article className="rounded-2xl bg-white shadow-md p-5">
                <h3 className="text-sm font-semibold text-slate-900 mb-1">
                  Master of Science – Computer Science
                </h3>
                <p className="text-xs text-teal-700 mb-1">
                  University of Central Missouri
                </p>
                <p className="text-xs text-slate-500 mb-1">
                  United States · Jan 2023 – Aug 2024
                </p>
                <p className="text-xs text-slate-600">GPA: 3.58 / 4.0</p>
              </article>

              <article className="rounded-2xl bg-white shadow-md p-5">
                <h3 className="text-sm font-semibold text-slate-900 mb-1">
                  Bachelor&apos;s – Electrical, Electronics and Communications
                  Engineering
                </h3>
                <p className="text-xs text-teal-700 mb-1">
                  Sreenidhi Institute of Science and Technology
                </p>
                <p className="text-xs text-slate-500 mb-1">
                  India · Aug 2017 – Jun 2021
                </p>
              </article>

              <article className="rounded-2xl bg-white shadow-md p-5">
                <h3 className="text-sm font-semibold text-slate-900 mb-1">
                  Certifications
                </h3>
                <ul className="list-disc list-inside text-xs text-slate-700 space-y-1">
                  <li>AWS Certified Developer – Associate</li>
                  <li>AWS Cloud Practitioner</li>
                  <li>Oracle Java SE 17 Developer (1Z0-829)</li>
                  <li>Meta Front-End Developer (Coursera)</li>
                </ul>
              </article>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 mb-2">
              Get In <span className="text-teal-600">Touch</span>
            </h2>
            <p className="text-sm md:text-base text-slate-500 mb-8">
              Open to full-time roles in Full Stack, Cloud-Native, and
              AI-enabled development roles.
            </p>

            <div className="grid md:grid-cols-4 gap-4 mb-8">
              <div className="rounded-2xl bg-slate-50 p-4 shadow-sm">
                <div className="text-[11px] uppercase tracking-[0.15em] text-slate-500 mb-1">
                  Email
                </div>
                <div className="text-xs md:text-sm text-slate-900">
                  <a
                    href="mailto:padma0485y@gmail.com"
                    className="text-teal-700 font-semibold"
                  >
                    padma0485y@gmail.com
                  </a>
                </div>
              </div>
              <div className="rounded-2xl bg-slate-50 p-4 shadow-sm">
                <div className="text-[11px] uppercase tracking-[0.15em] text-slate-500 mb-1">
                  Phone
                </div>
                <div className="text-xs md:text-sm text-slate-900">
                  +1 (816) 715-9394
                </div>
              </div>
              <div className="rounded-2xl bg-slate-50 p-4 shadow-sm">
                <div className="text-[11px] uppercase tracking-[0.15em] text-slate-500 mb-1">
                  LinkedIn
                </div>
                <div className="text-xs md:text-sm">
                  <a
                    href="https://www.linkedin.com/in/ypadma-reddy-0a5350153/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-teal-700 font-semibold"
                  >
                    Connect on LinkedIn
                  </a>
                </div>
              </div>
              <div className="rounded-2xl bg-slate-50 p-4 shadow-sm">
                <div className="text-[11px] uppercase tracking-[0.15em] text-slate-500 mb-1">
                  Location
                </div>
                <div className="text-xs md:text-sm text-slate-900">
                  Overland Park, Kansas, USA
                </div>
              </div>
            </div>

            <div className="border-t border-slate-200 pt-6 text-center">
              <p className="text-xs md:text-sm text-slate-500 mb-4">
                Ready to build something meaningful with modern Java, Python,
                React, and AI?
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <a
                  href="mailto:padma0485y@gmail.com"
                  className="inline-flex items-center gap-2 rounded-full bg-slate-900 text-white px-5 py-2.5 text-sm font-semibold shadow hover:bg-slate-950 transition"
                >
                  ✉ Send Me an Email
                </a>
                <a
                  href="/Padma_Full_Stack_Developer.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 hover:bg-slate-50 transition"
                >
                  ⬇ Download Resume
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="max-w-6xl mx-auto px-4 py-4 text-center text-xs md:text-sm text-slate-500">
          © {new Date().getFullYear()} Padma Yamapuram · Full Stack Java &
          Python Developer
        </div>
      </footer>
    </div>
  );
}
