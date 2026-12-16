import type { Event } from '../types';
import { organizers } from './organizers';

export const events: Event[] = [
  {
    id: 'GITHUB',
    title: 'Git & GitHub Bootcamp',
    shortDescription: 'Master version control from scratch. 3 Days intensive hands-on bootcamp with Git, GitHub, branching, PRs and open-source workflows.',
    description: `This intensive 3-Day hands-on online bootcamp is designed for students and early-career developers who want to master Git and GitHub from the ground up. You will move from the basics of version control to real-world collaboration workflows used by top engineering teams.

By the end of the 3 days, you will be able to confidently manage your code, collaborate with teams, review pull requests and contribute to open-source projects.

This is an interactive online live workshop — you will be writing commands, creating repos and collaborating in real time throughout the session.`,
    category: 'Git & Open Source',
    status: 'Closed',
    date: '2026-09-21',
    endDate: '2026-09-23',
    time: '06:00 PM',
    endTime: '07:30 PM',
    city: 'Online Mode',
    state: 'Google Meet / Zoom',
    imageUrl: 'https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?w=600&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?w=1200&q=85',
    organizers: [organizers[1], organizers[0], organizers[3]],
    speakers: [
      {
        id: 'spk-001',
        name: 'Reddy Prasanna Maddipatla',
        designation: 'Git & Open Source Lead Instructor',
        company: 'Kaizen Q Events',
        bio: 'Reddy Prasanna Maddipatla leads Git, GitHub, and open-source bootcamps, empowering students and developers to master version control, collaborative workflows, and software engineering.',
        imageUrl: 'https://res.cloudinary.com/dwv8kc9vb/image/upload/v1788806844/Reddi_Prassana_iqifrl.jpg',
        linkedin: 'https://www.linkedin.com/in/reddy-prasanna-maddipatla-279392306',
      },
    ],
    schedule: [
      { time: '06:00 PM – 07:30 PM', title: 'Day 1 (21 Sep): Git Foundations, Init & Commits', description: 'Understanding version control, installing Git, and making your first commits with clean commit messages.', type: 'session' },
      { time: '06:00 PM – 07:30 PM', title: 'Day 2 (22 Sep): Branching, Merging & Remote GitHub Repos', description: 'Branching strategies, pushing code, and collaborating on GitHub repositories.', type: 'session' },
      { time: '06:00 PM – 07:30 PM', title: 'Day 3 (23 Sep): Pull Requests, Merge Conflicts & Open Source', description: 'Resolving merge conflicts, PR code reviews, open-source workflows & verified certification.', type: 'session' },
    ],
    partners: [
      { id: 'prt-001', name: 'Kaizen Q', type: 'Skill Trainer', logoUrl: 'https://res.cloudinary.com/dwv8kc9vb/image/upload/v1788803368/Kaizen_Q_Logo_with_Background_qy0d1n.png' },
      { id: 'prt-002', name: 'Tenspick', type: 'Tech', logoUrl: 'https://res.cloudinary.com/dwv8kc9vb/image/upload/v1788802316/Picsart_25-11-12_13-19-54-694_j76nir.png' },
      { id: 'prt-003', name: 'Google Developer Groups', type: 'Tech', logoUrl: 'https://res.cloudinary.com/dwv8kc9vb/image/upload/v1788802581/GDG_Chapter_lockup_-_GDG_New_Delhi_2_oqrbyn.png' },
      { id: 'prt-004', name: 'ELITE WEB KINGDOM', type: 'Tech', logoUrl: 'https://res.cloudinary.com/dwv8kc9vb/image/upload/v1788802827/EWK_kaqgis.png' },
      { id: 'prt-007', name: 'Shaivika Groups', type: 'Event Organizer', logoUrl: 'https://res.cloudinary.com/dwv8kc9vb/image/upload/v1788803584/Shaivika_Groups_Logo_BGT_xo5vqx.png' },
      { id: 'prt-008', name: 'Naukri', type: 'Tech', logoUrl: 'https://res.cloudinary.com/dwv8kc9vb/image/upload/v1789981144/nuokari_img_oo0ugh.png' },
    ],
    venue: {
      name: 'Online Live Interactive Classroom (Google Meet / Zoom)',
      address: 'Live Stream link shared upon registration & in WhatsApp group',
      city: 'Online Mode',
      state: 'Live Virtual Workshop',
      pincode: 'Online',
    },
    tasks: [
      {
        id: 'tsk-001',
        title: '🚀 Day 1 Task Submission — Git Foundations',
        description: "Complete today's hands-on Git tasks, practice the commands, create meaningful commits, and submit your work through this form.",
        link: 'https://docs.google.com/forms/d/e/1FAIpQLSdahc6mk_ZovA1umaRZLhOIAFdVYsFEFRz_5Ajk5hobZw-R4g/viewform?usp=dialog',
      },
      {
        id: 'tsk-002',
        title: '🚀 Day 2 Task Submission — Branching & GitHub',
        description: "Practice branching strategies, push your code to remote repositories, and submit your work through this form.",
        link: 'https://docs.google.com/forms/d/e/1FAIpQLScpcYs0YXGCtPforleBieVMxHUwV5GKoLnm8Z7g1KPFbfb25Q/viewform?usp=publish-editor',
      },
      {
        id: 'tsk-003',
        title: '🚀 Day 3 Task Submission — Pull Requests & Open Source',
        description: "Create pull requests, resolve merge conflicts, and submit your work through this form.",
        link: 'https://docs.google.com/forms/d/e/1FAIpQLSf-oLAzl2H3yYjPjTlCJt0goa_lsWFX_RAQ7ZTP29cJnbYi_Q/viewform',
      }
    ],
    discussions: [
      {
        id: 'dis-001',
        author: { name: 'Rahul Nayak', avatarUrl: 'https://i.pravatar.cc/50?img=33' },
        message: 'Is this 3-day bootcamp suitable for complete beginners who have never used Git before?',
        timestamp: '2026-09-15T10:30:00Z',
        likes: 12,
        replies: 3,
      },
      {
        id: 'dis-002',
        author: { name: 'Sneha Patel', avatarUrl: 'https://i.pravatar.cc/50?img=44' },
        message: 'Will there be verified digital certificates provided for all 3 days of attendance?',
        timestamp: '2026-09-16T14:15:00Z',
        likes: 8,
        replies: 2,
      },
    ],
    whatYoullLearn: [
      'Git fundamentals: init, commit, push, pull, status, log',
      'Branching strategies and merge conflict resolution',
      'GitHub pull request and code review workflows',
      'Forking repositories and contributing to open-source',
      'Best practices for commit messages and repository organization',
    ],
    whatsIncluded: [
      '3-Day interactive online live bootcamp (6:00 PM – 7:30 PM)',
      'Learning materials and Git cheat sheets',
      'Verified Certificate of Completion',
      'Access to KQE community WhatsApp group & Slack',
      'Recorded session access post-event',
    ],
    tags: ['Git', 'GitHub', '3 Days Bootcamp', 'Online', 'Evening 6:00-7:30 PM', 'Reddy Prasanna Maddipatla'],
    whatsappGroupUrl: 'https://chat.whatsapp.com/Gmeo93g8weuACs0v6tiIxx?s=sh&p=a&mlu=4&ilr=4',
    maxAttendees: 150,
    currentAttendees: 1,
  },
  {
    id: 'PYTHON',
    title: 'Python with AI Bootcamp',
    shortDescription: '5 Days intensive hands-on bootcamp on Python for Artificial Intelligence, LLM APIs, LangChain, and autonomous agents.',
    description: `Python is the premier programming language for Artificial Intelligence. This 5-day hands-on online bootcamp takes you from Python programming foundations to building state-of-the-art AI systems and autonomous agent workflows.

Learn how to utilize PyTorch, OpenAI APIs, LangChain, and LangGraph to build self-reasoning AI applications capable of planning, tool usage, and real-time execution. Ideal for students and developers eager to enter the AI engineering industry.`,
    category: 'Bootcamp',
    status: 'Closed',
    date: '2026-09-28',
    endDate: '2026-10-02',
    time: '06:00 PM',
    endTime: '07:30 PM',
    city: 'Online Mode',
    state: 'Google Meet / Zoom',
    imageUrl: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=600&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1200&q=85',
    organizers: [organizers[1], organizers[0], organizers[3]],
    speakers: [
      {
        id: 'spk-002',
        name: 'Laxmi Prasanna Narapareddy',
        designation: 'AI/ML Lead Instructor & Data Scientist',
        company: 'Kaizen Q Events',
        bio: 'Laxmi Prasanna Narapareddy specializes in Python AI architectures, machine learning workflows, and building agentic LLM solutions for developers and students.',
        imageUrl: '/speakers/laxmi-prasanna.jpg',
        linkedin: 'https://www.linkedin.com/in/laxmi-prasanna-narapareddy-062656332',
      },
    ],
    schedule: [
      { time: '06:00 PM – 07:30 PM', title: 'Day 1 (28 Sep): Python Foundations for AI', description: 'Data structures, NumPy, Pandas and asynchronous programming for data pipelines.', type: 'session' },
      { time: '06:00 PM – 07:30 PM', title: 'Day 2 (29 Sep): Machine Learning & Neural Network Basics', description: 'Understanding ML models, PyTorch fundamentals, and training pipelines.', type: 'session' },
      { time: '06:00 PM – 07:30 PM', title: 'Day 3 (30 Sep): LLM APIs & Prompt Engineering with Python', description: 'Connecting Python to OpenAI, Anthropic, and open-weights models.', type: 'session' },
      { time: '06:00 PM – 07:30 PM', title: 'Day 4 (01 Oct): Building Autonomous Agents with LangGraph', description: 'Tool calling, memory management, and multi-agent coordination.', type: 'session' },
      { time: '06:00 PM – 07:30 PM', title: 'Day 5 (02 Oct): Capstone AI Project & FastAPI Deployment', description: 'Deploying your AI agent as a REST API and verified certificate distribution.', type: 'session' },
    ],
    partners: [
      { id: 'prt-001', name: 'Kaizen Q', type: 'Skill Trainer', logoUrl: 'https://res.cloudinary.com/dwv8kc9vb/image/upload/v1788803368/Kaizen_Q_Logo_with_Background_qy0d1n.png' },
      { id: 'prt-002', name: 'Tenspick', type: 'Tech', logoUrl: 'https://res.cloudinary.com/dwv8kc9vb/image/upload/v1788802316/Picsart_25-11-12_13-19-54-694_j76nir.png' },
      { id: 'prt-003', name: 'Google Developer Groups', type: 'Tech', logoUrl: 'https://res.cloudinary.com/dwv8kc9vb/image/upload/v1788802581/GDG_Chapter_lockup_-_GDG_New_Delhi_2_oqrbyn.png' },
      { id: 'prt-004', name: 'ELITE WEB KINGDOM', type: 'Tech', logoUrl: 'https://res.cloudinary.com/dwv8kc9vb/image/upload/v1788802827/EWK_kaqgis.png' },
      { id: 'prt-007', name: 'Shaivika Groups', type: 'Event Organizer', logoUrl: 'https://res.cloudinary.com/dwv8kc9vb/image/upload/v1788803584/Shaivika_Groups_Logo_BGT_xo5vqx.png' },
      { id: 'prt-008', name: 'Naukri', type: 'Tech', logoUrl: 'https://res.cloudinary.com/dwv8kc9vb/image/upload/v1789981144/nuokari_img_oo0ugh.png' },
    ],
    venue: {
      name: 'Online Live Interactive Classroom (Google Meet / Zoom)',
      address: 'Live Stream link shared upon registration & in WhatsApp group',
      city: 'Online Mode',
      state: 'Live Virtual Workshop',
      pincode: 'Online',
    },
    tasks: [
      {
        id: 'tsk-py-001',
        title: '🚀 All Python with AI Bootcamp Tasks',
        description: "Complete 5 Day's hands-on Python tasks, practice the foundations, and submit your work through this link.",
        link: 'https://kaizen-q-events-pythonday1task.vercel.app/',
      }
    ],
    discussions: [
      {
        id: 'dis-022',
        author: { name: 'Pooja Verma', avatarUrl: 'https://i.pravatar.cc/50?img=45' },
        message: 'Is prior experience with Python required for this 5-day bootcamp?',
        timestamp: '2026-09-18T14:30:00Z',
        likes: 14,
        replies: 3,
      },
    ],
    whatYoullLearn: [
      'Python advanced patterns for AI data processing',
      'Building autonomous AI agents using LangGraph and CrewAI',
      'Function calling, tool integration, and structured output parsing',
      'Optimizing prompt execution and asynchronous agent loops',
      'Building and serving production AI endpoints with FastAPI',
    ],
    whatsIncluded: [
      '5-Day interactive online live bootcamp (6:00 PM – 7:30 PM)',
      'Complete Python code templates & starter repositories',
      'Verified Certificate of Completion',
      'Live Q&A with instructor Laxmi Prasanna',
    ],
    tags: ['Python', 'AI', '5 Days Bootcamp', 'Online', 'Evening 6:00-7:30 PM', 'Laxmi Prasanna'],
    whatsappGroupUrl: 'https://chat.whatsapp.com/DdytUaOr7LPHiwau7eAkBe?s=sh&p=a&mlu=4&ilr=4',
    maxAttendees: 120,
    currentAttendees: 1,
  },
  {
    id: 'JAVA',
    title: 'Java with AI Masterclass',
    shortDescription: '5 Days hands-on bootcamp on modern Java, Spring Boot 3, Spring AI, Vector DBs, and Enterprise RAG microservices.',
    description: `Join us for a 5-day comprehensive online workshop on integrating Artificial Intelligence into Java enterprise ecosystems. Java developers can now seamlessly connect with LLMs, vector databases, and AI models using Spring AI and LangChain4j.

In this hands-on masterclass, you will learn how to build AI-powered microservices, implement RAG (Retrieval-Augmented Generation) in Java, and deploy enterprise-grade AI features while maintaining security, type safety, and high performance.`,
    category: 'Workshop',
    status: 'Closed',
    date: '2026-10-03',
    endDate: '2026-10-07',
    time: '06:00 PM',
    endTime: '07:30 PM',
    city: 'Online Mode',
    state: 'Google Meet / Zoom',
    imageUrl: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1200&q=85',
    organizers: [organizers[1], organizers[0], organizers[3]],
    speakers: [
      {
        id: 'spk-003',
        name: 'Kaligiri Hemadri',
        designation: 'Enterprise Java & Systems Architect',
        company: 'Kaizen Q Events',
        bio: 'Kaligiri Hemadri is a systems architect and lead Java instructor at Kaizen Q Events specializing in modern Java 21, Spring Boot 3, Spring AI, enterprise cloud architectures, and RAG systems.',
        imageUrl: '/speakers/hemadri.jpg',
        linkedin: 'https://www.linkedin.com/in/hemadri-kaligiri06',
      },
    ],
    schedule: [
      { time: '06:00 PM – 07:30 PM', title: 'Day 1 (03 Oct): Modern Java 21 & Spring Boot 3 Foundations', description: 'Core principles, dependency injection, and REST microservices setup.', type: 'session' },
      { time: '06:00 PM – 07:30 PM', title: 'Day 2 (04 Oct): Spring AI & LangChain4j Integration', description: 'Connecting Spring Boot microservices to LLM models with structured outputs.', type: 'session' },
      { time: '06:00 PM – 07:30 PM', title: 'Day 3 (05 Oct): Vector Databases (PGvector) & Embeddings', description: 'Storing and querying vector embeddings in Java applications.', type: 'session' },
      { time: '06:00 PM – 07:30 PM', title: 'Day 4 (06 Oct): Enterprise RAG (Retrieval-Augmented Generation)', description: 'Building document search and contextual question-answering in Java.', type: 'session' },
      { time: '06:00 PM – 07:30 PM', title: 'Day 5 (07 Oct): Security Guardrails, Production Deployment & Certs', description: 'Rate limiting, prompt safety, docker deployment, and certificate distribution.', type: 'session' },
    ],
    partners: [
      { id: 'prt-001', name: 'Kaizen Q', type: 'Skill Trainer', logoUrl: 'https://res.cloudinary.com/dwv8kc9vb/image/upload/v1788803368/Kaizen_Q_Logo_with_Background_qy0d1n.png' },
      { id: 'prt-002', name: 'Tenspick', type: 'Tech', logoUrl: 'https://res.cloudinary.com/dwv8kc9vb/image/upload/v1788802316/Picsart_25-11-12_13-19-54-694_j76nir.png' },
      { id: 'prt-003', name: 'Google Developer Groups', type: 'Tech', logoUrl: 'https://res.cloudinary.com/dwv8kc9vb/image/upload/v1788802581/GDG_Chapter_lockup_-_GDG_New_Delhi_2_oqrbyn.png' },
      { id: 'prt-004', name: 'ELITE WEB KINGDOM', type: 'Tech', logoUrl: 'https://res.cloudinary.com/dwv8kc9vb/image/upload/v1788802827/EWK_kaqgis.png' },
      { id: 'prt-007', name: 'Shaivika Groups', type: 'Event Organizer', logoUrl: 'https://res.cloudinary.com/dwv8kc9vb/image/upload/v1788803584/Shaivika_Groups_Logo_BGT_xo5vqx.png' },
      { id: 'prt-008', name: 'Naukri', type: 'Tech', logoUrl: 'https://res.cloudinary.com/dwv8kc9vb/image/upload/v1789981144/nuokari_img_oo0ugh.png' },
    ],
    venue: {
      name: 'Online Live Interactive Classroom (Google Meet / Zoom)',
      address: 'Live Stream link shared upon registration & in WhatsApp group',
      city: 'Online Mode',
      state: 'Live Virtual Workshop',
      pincode: 'Online',
    },
    tasks: [
      {
        id: 'tsk-java-001',
        title: '🚀 All Java with AI Bootcamp Tasks',
        description: "Complete 5 Day's hands-on Java tasks, practice the foundations, and submit your work through this link.",
        link: 'https://www.kqeannouncements.xyz/',
      }
    ],
    discussions: [
      {
        id: 'dis-021',
        author: { name: 'Karthik Raja', avatarUrl: 'https://i.pravatar.cc/50?img=12' },
        message: 'Will Spring Boot 3.x with Java 21 be used during this 5-day bootcamp?',
        timestamp: '2026-09-20T10:00:00Z',
        likes: 10,
        replies: 2,
      },
    ],
    whatYoullLearn: [
      'Integrating Spring AI and LangChain4j into Java applications',
      'Connecting Java microservices to OpenAI, Anthropic, and local LLMs',
      'Implementing Vector Databases (PGvector, Milvus) with Java',
      'Retrieval-Augmented Generation (RAG) architecture in Java',
      'Enterprise AI security, rate limiting, and prompt guardrails',
    ],
    whatsIncluded: [
      '5-Day hands-on evening masterclass (6:00 PM – 7:30 PM)',
      'Enterprise starter templates and source code repositories',
      'Verified Certificate of Completion',
      'Direct mentorship with Kaligiri Hemadri',
    ],
    tags: ['Java', 'Spring AI', '5 Days Bootcamp', 'Online', 'Evening 6:00-7:30 PM', 'Kaligiri Hemadri'],
    whatsappGroupUrl: 'https://chat.whatsapp.com/Fw2pIHUKHsaECClAMgif61?s=sh&p=a&mlu=4&ilr=4',
    maxAttendees: 100,
    currentAttendees: 1,
  },
  {
    id: 'GENERATIVE AI',
    title: 'Generative AI Masterclass',
    shortDescription: '5 Days intensive masterclass on Generative AI, Fine-Tuning Open-Weights Models, Multimodal AI, and RAG architectures.',
    description: `Generative AI is transforming software engineering, creative industries, and enterprise productivity. This 5-day online masterclass brings together practical architectures, live coding demos, and hands-on LLM engineering.

Discover how to fine-tune open-weights models (Llama 3, Mistral), implement advanced RAG architectures, handle multimodal prompts (vision & audio), and evaluate generative models for production deployment.`,
    category: 'AI',
    status: 'Closed',
    date: '2026-10-08',
    endDate: '2026-10-12',
    time: '06:00 PM',
    endTime: '07:30 PM',
    city: 'Online Mode',
    state: 'Google Meet / Zoom',
    imageUrl: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=600&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=1200&q=85',
    organizers: [organizers[1], organizers[0], organizers[3]],
    speakers: [
      {
        id: 'spk-004',
        name: 'Sharabu Manoj Kumar',
        designation: 'Generative AI & LLM Systems Specialist',
        company: 'Kaizen Q Events',
        bio: 'Sharabu Manoj Kumar leads generative AI initiatives and specializes in large language model fine-tuning, advanced multimodal architectures, and production AI deployments.',
        imageUrl: '/speakers/manoj.jpg',
        linkedin: 'https://www.linkedin.com/in/sharabu-manoj-kumar',
      },
    ],
    schedule: [
      { time: '06:00 PM – 07:30 PM', title: 'Day 1 (08 Oct): Generative AI Landscape & Model Architectures', description: 'Transformers, attention mechanisms, tokenization and model parameters.', type: 'session' },
      { time: '06:00 PM – 07:30 PM', title: 'Day 2 (09 Oct): Advanced Prompt Engineering & Structured Outputs', description: 'Few-shot prompting, JSON output enforcement, and guardrails.', type: 'session' },
      { time: '06:00 PM – 07:30 PM', title: 'Day 3 (10 Oct): Advanced RAG, Hybrid Search & Re-ranking', description: 'Semantic search, hybrid vector retrieval, and chunking strategies.', type: 'session' },
      { time: '06:00 PM – 07:30 PM', title: 'Day 4 (11 Oct): Fine-Tuning Open-Weights Models (LoRA / QLoRA)', description: 'PEFT, parameter-efficient fine-tuning on custom datasets.', type: 'session' },
      { time: '06:00 PM – 07:30 PM', title: 'Day 5 (12 Oct): Multimodal AI, Model Evaluation & Certifications', description: 'Vision & Audio AI pipelines, model evaluation metrics & certificate issuance.', type: 'session' },
    ],
    partners: [
      { id: 'prt-001', name: 'Kaizen Q', type: 'Skill Trainer', logoUrl: 'https://res.cloudinary.com/dwv8kc9vb/image/upload/v1788803368/Kaizen_Q_Logo_with_Background_qy0d1n.png' },
      { id: 'prt-002', name: 'Tenspick', type: 'Tech', logoUrl: 'https://res.cloudinary.com/dwv8kc9vb/image/upload/v1788802316/Picsart_25-11-12_13-19-54-694_j76nir.png' },
      { id: 'prt-003', name: 'Google Developer Groups', type: 'Tech', logoUrl: 'https://res.cloudinary.com/dwv8kc9vb/image/upload/v1788802581/GDG_Chapter_lockup_-_GDG_New_Delhi_2_oqrbyn.png' },
      { id: 'prt-004', name: 'ELITE WEB KINGDOM', type: 'Tech', logoUrl: 'https://res.cloudinary.com/dwv8kc9vb/image/upload/v1788802827/EWK_kaqgis.png' },
      { id: 'prt-007', name: 'Shaivika Groups', type: 'Event Organizer', logoUrl: 'https://res.cloudinary.com/dwv8kc9vb/image/upload/v1788803584/Shaivika_Groups_Logo_BGT_xo5vqx.png' },
      { id: 'prt-008', name: 'Naukri', type: 'Tech', logoUrl: 'https://res.cloudinary.com/dwv8kc9vb/image/upload/v1789981144/nuokari_img_oo0ugh.png' },
    ],
    venue: {
      name: 'Online Live Interactive Classroom (Google Meet / Zoom)',
      address: 'Live Stream link shared upon registration & in WhatsApp group',
      city: 'Online Mode',
      state: 'Live Virtual Workshop',
      pincode: 'Online',
    },
    tasks: [
      {
        id: 'tsk-genai-001',
        title: '🚀 All Generative AI Masterclass Tasks',
        description: "Complete 5 Day's hands-on Generative AI tasks, practice the architectures, and submit your work through this link.",
        link: 'https://www.kqeannouncements.xyz/',
      }
    ],
    discussions: [
      {
        id: 'dis-023',
        author: { name: 'Arun Prakash', avatarUrl: 'https://i.pravatar.cc/50?img=15' },
        message: 'Will the 5-day summit cover open-source model fine-tuning with local GPUs and Colab?',
        timestamp: '2026-09-22T11:15:00Z',
        likes: 19,
        replies: 5,
      },
    ],
    whatYoullLearn: [
      'Architecting production-ready Generative AI solutions',
      'Advanced RAG techniques (hybrid retrieval, re-ranking)',
      'Efficient fine-tuning with LoRA, QLoRA, and PEFT',
      'Multimodal AI integration (Text, Image, Audio)',
      'LLM evaluation frameworks, benchmarking, and observability',
    ],
    whatsIncluded: [
      '5-Day online masterclass access (6:00 PM – 7:30 PM)',
      'Access to talk recordings and slide decks',
      'Verified Certificate of Participation',
      'Direct interaction with Sharabu Manoj Kumar',
    ],
    tags: ['Generative AI', 'LLM', '5 Days Bootcamp', 'Online', 'Evening 6:00-7:30 PM', 'Sharabu Manoj Kumar'],
    whatsappGroupUrl: 'https://chat.whatsapp.com/HOO0SWFMmgA43p8goTWJsh?s=sh&p=a&mlu=4&ilr=4',
    maxAttendees: 200,
    currentAttendees: 1,
  },
  {
    id: 'AGENTIC_AI',
    title: 'Agentic AI Workshop',
    shortDescription: '7 Days intensive bootcamp on Python Foundations, Generative AI, LLMs, AI Agents, and Real-World Projects.',
    description: `Generative AI and Agentic AI are revolutionizing the tech industry. This 7-day comprehensive online workshop will guide you through Python Foundations to building real-world AI Agents.

Join us to learn how to create autonomous agents that can plan, execute tools, and coordinate with other agents using the latest Agentic AI frameworks.`,
    category: 'Workshop',
    status: 'Open',
    date: '2027-01-04',
    endDate: '2027-01-09',
    time: '06:00 PM',
    endTime: '07:30 PM',
    city: 'Online Mode',
    state: 'Google Meet / Zoom',
    imageUrl: 'https://res.cloudinary.com/dwv8kc9vb/image/upload/v1790789042/Gen_AI_C_KQE_Img_g49qca.webp',
    bannerUrl: 'https://res.cloudinary.com/dwv8kc9vb/image/upload/v1790789042/Gen_AI_C_KQE_Img_g49qca.webp',
    organizers: [organizers[1], organizers[0]],
    speakers: [
      {
        id: 'spk-004',
        name: 'Sharabu Manoj Kumar',
        designation: 'Generative AI & LLM Systems Specialist',
        company: 'Kaizen Q Events',
        bio: 'Sharabu Manoj Kumar leads generative AI initiatives and specializes in large language model fine-tuning, advanced multimodal architectures, and production AI deployments.',
        imageUrl: '/speakers/manoj.jpg',
        linkedin: 'https://www.linkedin.com/in/sharabu-manoj-kumar',
      },
    ],
    schedule: [
      { time: '06:00 PM – 07:30 PM', title: 'Day 1 (04 Jan): Python Foundations', description: 'Core Python skills required for AI development.', type: 'session' },
      { time: '06:00 PM – 07:30 PM', title: 'Day 2 (05 Jan): Generative AI & LLMs Basics', description: 'Understanding LLMs and prompt engineering.', type: 'session' },
      { time: '06:00 PM – 07:30 PM', title: 'Day 3 (06 Jan): Introduction to Agentic AI', description: 'Concept of AI Agents and autonomous systems.', type: 'session' },
      { time: '06:00 PM – 07:30 PM', title: 'Day 4 (07 Jan): Tool Calling and Execution', description: 'Equipping agents with tools (web search, calculators).', type: 'session' },
      { time: '06:00 PM – 07:30 PM', title: 'Day 5 (08 Jan): Memory and Planning', description: 'Adding memory and reasoning to AI Agents.', type: 'session' },
      { time: '06:00 PM – 07:30 PM', title: 'Day 6 (09 Jan): Multi-Agent Systems', description: 'Coordinating multiple agents for complex tasks.', type: 'session' },
      { time: '06:00 PM – 07:30 PM', title: 'Day 7 (09 Jan): Real-World Projects', description: 'Capstone project and deployment.', type: 'session' },
    ],
    partners: [
      { id: 'prt-001', name: 'Kaizen Q', type: 'Skill Trainer', logoUrl: 'https://res.cloudinary.com/dwv8kc9vb/image/upload/v1788803368/Kaizen_Q_Logo_with_Background_qy0d1n.png' },
    ],
    venue: {
      name: 'Online Live Interactive Classroom (Google Meet / Zoom)',
      address: 'Live Stream link shared upon registration & in WhatsApp group',
      city: 'Online Mode',
      state: 'Live Virtual Workshop',
      pincode: 'Online',
    },
    discussions: [],
    whatYoullLearn: [
      'Python Foundations',
      'Generative AI and LLMs',
      'AI Agents (Agentic AI)',
      'Real-World Projects'
    ],
    whatsIncluded: [
      '7-Day online interactive classes',
      'Access to session recordings',
      'Verified Certificate of Completion',
    ],
    tags: ['AI', 'Agentic AI', '7 Days Workshop', 'Online'],
    maxAttendees: 150,
    currentAttendees: 0,
    originalPrice: 1499,
    price: 299,
    isPaid: true,
    faqs: [
      { question: 'Do I need prior Python knowledge?', answer: 'Basic programming knowledge is helpful, but Day 1 covers Python Foundations.' },
      { question: 'Will I get a certificate?', answer: 'Yes, a verified certificate is provided upon completion.' },
      { question: 'Are the sessions recorded?', answer: 'Yes, all live sessions are recorded and available for lifetime access.' },
    ],
  },
  {
    id: 'AGENTIC_AI_WEBINAR',
    title: 'Agentic AI Webinar',
    shortDescription: 'Explore how AI agents think, plan, make decisions, and take action to solve real-world problems. Live online webinar with participation certificate.',
    description: `🚀 *EXPLORE. LEARN. BUILD.*

*Discover the Future of Artificial Intelligence with Agentic AI!*

Are you ready to understand how the next generation of Artificial Intelligence works?

Join our exclusive *Agentic AI Webinar* to explore how intelligent AI agents can understand instructions, make decisions, plan tasks, use external tools, and perform actions autonomously to solve real-world problems.

✨ *What You Will Learn*

🧠 *Introduction to Agentic AI* – Understand what AI agents are and how they work.

⚙️ *Tool Calling & Integration* – Learn how AI agents interact with external tools and applications.

💡 *Memory & Planning* – Explore how agents remember information, plan tasks, and make decisions.

🤖 *Building Intelligent Agents* – Understand the fundamentals of creating practical AI agents.

💻 *Live Demonstration* – Experience real-world Agentic AI applications through a live demo.

🙋 *Interactive Q&A* – Get your questions answered directly by the speaker.

*📅 Webinar Details*

- *Date:* Tuesday, 22 December 2026
- *Time:* 6:00 PM – 8:00 PM IST
- *Mode:* Live Online (Google Meet / Zoom)

*🎁 What You Will Get*

- Participation Certificate
- Practical Knowledge of Agentic AI
- Understanding of Real-World AI Applications
- Insights into Emerging AI Technologies

*🎯 Who Should Attend?*

This webinar is designed for B.Tech students, beginners, developers, aspiring AI engineers, and technology enthusiasts who want to understand the future of AI and explore opportunities in Agentic AI.

*No advanced AI experience is required. Just bring your curiosity and willingness to learn!*

🔥 *Real Agents. Real Skills. Real-World Impact.*

Take your first step towards understanding and building the next generation of intelligent AI systems!`,
    category: 'Tech Talk',
    status: 'Open',
    date: '2026-12-22',
    endDate: '2026-12-22',
    time: '06:00 PM',
    endTime: '08:00 PM',
    city: 'Online Mode',
    state: 'Google Meet / Zoom',
    imageUrl: '/events/agentic-ai-webinar.jpg',
    bannerUrl: '/events/agentic-ai-webinar.jpg',
    organizers: [organizers[1], organizers[0]],
    speakers: [
      {
        id: 'spk-004',
        name: 'Sharabu Manoj Kumar',
        designation: 'Generative AI & LLM Systems Specialist',
        company: 'Kaizen Q Events',
        bio: 'Sharabu Manoj Kumar leads generative AI initiatives and specializes in large language model fine-tuning, advanced multimodal architectures, and production AI deployments.',
        imageUrl: '/speakers/manoj.jpg',
        linkedin: 'https://www.linkedin.com/in/sharabu-manoj-kumar',
      },
    ],
    schedule: [
      { time: '06:00 PM – 06:30 PM', title: 'Understanding Agentic AI', description: 'How AI agents think, reason, and act autonomously.', type: 'session' },
      { time: '06:30 PM – 07:00 PM', title: 'Tool Calling – Giving Agents Real Tools', description: 'Connecting LLMs to APIs, search, and external tools.', type: 'session' },
      { time: '07:00 PM – 07:30 PM', title: 'Memory & Planning – Making Agents Reason and Plan', description: 'Short-term/long-term memory and multi-step planning.', type: 'session' },
      { time: '07:30 PM – 08:00 PM', title: 'Live Demo & Interactive Q&A', description: 'End-to-end live agent demo and Q&A with attendees.', type: 'session' },
    ],
    partners: [
      { id: 'prt-001', name: 'Kaizen Q', type: 'Skill Trainer', logoUrl: 'https://res.cloudinary.com/dwv8kc9vb/image/upload/v1788803368/Kaizen_Q_Logo_with_Background_qy0d1n.png' },
    ],
    venue: {
      name: 'Online Live Interactive Webinar (Google Meet / Zoom)',
      address: 'Live Stream link shared upon registration & in WhatsApp group',
      city: 'Online Mode',
      state: 'Live Virtual Webinar',
      pincode: 'Online',
    },
    discussions: [],
    whatYoullLearn: [
      'Introduction to Agentic AI – Understand what AI agents are and how they work',
      'Tool Calling & Integration – Learn how AI agents interact with external tools and applications',
      'Memory & Planning – Explore how agents remember information, plan tasks, and make decisions',
      'Building Intelligent Agents – Understand the fundamentals of creating practical AI agents',
      'Live Demonstration – Experience real-world Agentic AI applications through a live demo',
      'Interactive Q&A – Get your questions answered directly by the speaker',
    ],
    whatsIncluded: [
      'Participation Certificate',
      'Practical Knowledge of Agentic AI',
      'Understanding of Real-World AI Applications',
      'Insights into Emerging AI Technologies',
    ],
    tags: ['Tech Talk', 'Agentic AI', '1 Day Webinar', 'Free', 'Online', 'Evening 6:00-8:00 PM'],
    whatsappGroupUrl: 'https://chat.whatsapp.com/IC2RHavyb6l4bSYCaXda42?s=cl&p=a&iam=2',
    maxAttendees: 500,
    currentAttendees: 0,
    isPaid: false,
    faqs: [
      { question: 'Is this webinar completely free?', answer: 'Yes, the Agentic AI Webinar is 100% free to attend.' },
      { question: 'Will I receive a certificate?', answer: 'Yes, all attendees receive a Participation Certificate.' },
      { question: 'Who can join this webinar?', answer: 'Students, beginners, developers, and AI enthusiasts are all welcome.' },
    ],
  },
];
