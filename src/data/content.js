import b2BernAwardImage from '../resources/Projects/B-to-Bern/assets/stregoni-second-place.webp';
import b2BernPresentationImage from '../resources/Projects/B-to-Bern/assets/presentation.webp';
import b2BernTeamWorkImage from '../resources/Projects/B-to-Bern/assets/team-work.webp';

export const profile = {
  name: 'Renato Mignone',
  headline:
    'Security Engineer | Security Research | Agentic AI Security | Privacy-Preserving Authorization',
  headlineItems: [
    {
      label: 'Agentic Systems Lab',
      orgLabel: '@ETH Zürich',
      orgHref: 'https://www.agenticsystemslab.org/',
    },
    {
      label: 'MSc Cybersecurity Engineering',
      orgLabel: '@PoliTo',
      orgHref: 'https://www.polito.it/',
    },
    {
      label: 'IEEE-HKN',
      href: 'https://hkn.ieee.org/',
    },
    {
      label: 'Agentic AI Security',
    },
    {
      label: 'Secure Agent Systems',
    },
  ],
  relocationNote: 'Always open to relocation for new experiences.',
  status: 'Open to opportunities',
  currentRole:
    'Security engineer focused on secure agentic AI systems, with experience across systems security, AI-driven threat detection, and privacy-preserving authorization.',
  avatarUrl: '/renato-mignone-profile.webp',
  avatarAlt: 'Portrait of Renato Mignone',
  avatarWidth: 1000,
  avatarHeight: 1000,
  links: [
    {
      label: 'GitHub',
      href: 'https://github.com/RenatoMignone',
      icon: 'github',
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/renato-mignone/',
      icon: 'linkedin',
    },
    {
      label: 'Email',
      href: 'mailto:renato.mignone@gmail.com',
      icon: 'email',
    },
  ],
  contactNote: "Let's keep in touch!",
  footer: '@ ETH Agentic Systems Lab',
};

export const bio = `I am a **Security Engineer** working across **Security Research**, **Systems Security**, **AI for Cybersecurity**, and **Agentic AI Security**. My current focus is understanding how agentic systems can be designed, evaluated, and secured across their tools, permissions, context, memory, execution, and human-control boundaries.

I am currently working with the **ETH Agentic Systems Lab**, focusing on agentic AI systems and their security, safety, reliability, robustness, evaluation, and real-world deployment.

Previously, at **Huawei Research's Data and Privacy Protection Lab**, I worked on privacy-enhancing technologies and privacy-preserving authorization. My thesis specified, implemented, and evaluated policy-based anonymous tokens with a post-quantum security target, aiming to verify scoped authorization facts while minimizing unnecessary identity disclosure and persistent tracking.`;

export const aboutOverview = {
  focusedOn: [
    'Agentic AI Systems & Security',
    'Secure Agent Deployment',
    'Privacy-Preserving Authorization',
  ],
  journey: [
    'Built a security foundation across software behavior analysis, Linux and systems security, AI-driven threat detection, privacy, and secure software engineering.',
    'Now researching how agentic systems can be designed, evaluated, and secured across their architectures, tools, context, execution, and human-control boundaries.',
  ],
  outsideWork: ['Basketball', 'Outdoors & hiking', 'New landscapes'],
};

export const skillGroups = [
  {
    title: 'Security Engineering',
    items: [
      'penetration testing',
      'vulnerability research and exploitation',
      'kernel security and eBPF',
      'binary analysis (Ghidra, GDB, radare2)',
      'malware analysis',
      'web application security (OWASP Top 10)',
    ],
  },
  {
    title: 'Threat Detection & Response',
    items: [
      'MITRE ATT&CK framework',
      'threat modeling',
      'network intrusion detection (NIDS/IDS)',
      'anomaly detection',
      'incident response',
      'threat intelligence',
      'detection engineering',
    ],
  },
  {
    title: 'Cryptography',
    items: [
      'post-quantum cryptography (lattice-based, hash-based)',
      'CRYSTALS-Dilithium and SPHINCS+',
      'policy-based anonymous tokens',
      'blind signatures',
      'zero-knowledge proofs (ZKP)',
      'STARKs and anonymous credentials',
      'OPRFs and anonymous tokens',
      'PKI and OpenSSL',
      'cryptographic protocol design',
    ],
  },
  {
    title: 'AI for Cybersecurity',
    items: [
      'AI-based threat detection',
      'PyTorch and scikit-learn',
      'PyTorch Geometric, GNN, RNN/LSTM/GRU, FFNN',
      'transformers (BERT, UniXcoder)',
      'Doc2Vec, Word2Vec, TF-IDF',
      'malware classification and intrusion detection',
      'adversarial ML',
      'AI-assisted forensic validation',
      'agentic AI security direction',
      'model-to-tool attack surface analysis',
      'LLM workflow trust boundaries',
    ],
  },
  {
    title: 'Agentic AI Systems',
    items: [
      'agentic workflow design and orchestration',
      'multi-agent system architecture',
      'ReAct-based agent systems (LangChain, LangGraph, Langfuse)',
      'context engineering and prompt design',
      'structured agent skills and context routing',
      'Codex, Claude Code, Gemini CLI, OpenCode',
      'LLM API integration (Gemini, OpenRouter)',
      'coding agent pipelines and tooling',
    ],
  },
  {
    title: 'Programming',
    items: [
      'Python (multithreading, automation, ML/AI)',
      'C/C++ (systems, cryptographic implementations)',
      'Rust (PQC and cryptographic libraries)',
      'TypeScript and JavaScript',
      'Bash, SQL, and Java',
      'Assembly (RISC-V, ARM)',
    ],
  },
  {
    title: 'Systems & Platforms',
    items: [
      'Linux (Kali, Ubuntu)',
      'Docker and container security',
      'QEMU and virtualization-driven testing',
      'Git and development workflows',
      'GitHub Actions and npm packaging',
      'bpftool, Wireshark, Nmap',
      'GNS3 and network lab simulation',
    ],
  },
];

const imageModules = import.meta.glob('../resources/images/**/*.{png,jpg,jpeg,webp,avif,svg}', {
  eager: true,
  import: 'default',
});

function getImage(relativePath) {
  const key = `../resources/images/${relativePath}`;
  return imageModules[key] ?? null;
}

function withThumbnailMeta(item) {
  if (!item) {
    return item;
  }

  return {
    ...item,
    width: item.width || 116,
    height: item.height || 68,
  };
}

function withLogoMeta(logo) {
  if (!logo) {
    return logo;
  }

  return {
    ...logo,
    width: logo.width || 46,
    height: logo.height || 46,
  };
}

function withCardImageMeta(items) {
  return items.map((item) => ({
    ...item,
    logo: withLogoMeta(item.logo),
    mediaLinks: Array.isArray(item.mediaLinks) ? item.mediaLinks.map(withThumbnailMeta) : item.mediaLinks,
  }));
}

export const aboutBanner = {
  src: getImage('About/banner.webp'),
  alt: 'About banner',
  width: 1600,
  height: 900,
};

export const aboutMediaLinks = [
  {
    src: getImage('Experience/Huawei/Dusseldorf.webp'),
    alt: 'Dusseldorf, Germany',
    href: 'https://www.huawei.com/en/corporate-information/research-development',
  },
  {
    src: getImage('Education/PoliTo/Castello_Vale.webp'),
    alt: 'Politecnico di Torino context',
    href: 'https://www.polito.it/en/education/master-s-degree-programmes/cybersecurity-engineering',
  },
  {
    src: getImage('Experience/IEEE-HKN/IEEE-HKN_Hackathon.webp'),
    alt: 'IEEE-HKN Hackathon 2025',
    href: 'https://hkn.ieee.org/alumni-news/2026/02/engineering-a-shared-future-the-2025-ieee-hkn-global-hackathon',
  },
].map(withThumbnailMeta);

const experienceEntries = [
  {
    role: 'Agentic AI Systems Research',
    org: 'ETH Agentic Systems Lab',
    location: 'Zürich, Switzerland',
    period: 'September 2026 to Present',
    type: 'research',
    typeLabel: 'Research',
    logoFallback: 'ASL',
    logo: {
      src: getImage('Experience/AgenticSystemsLab/Agentic_Systems_Lab_Mark.webp'),
      alt: 'Agentic Systems Lab aperture mark',
      href: 'https://www.agenticsystemslab.org/',
    },
    mediaLinks: [
      {
        src: getImage('Experience/AgenticSystemsLab/Agentic_Systems_Lab_Logo.svg'),
        alt: 'Official Agentic Systems Lab wordmark',
        href: 'https://www.agenticsystemslab.org/',
        fit: 'contain',
      },
      {
        src: getImage('Experience/AgenticSystemsLab/ETH_Zurich_Campus.webp'),
        alt: 'ETH Zürich main building and city campus',
        href: 'https://www.agenticsystemslab.org/',
      },
    ],
    bullets: [
      '**Agentic AI systems:** Technical experimentation and research on agentic systems, their architectures, and evaluation in real-world environments.',
      '**Security and trustworthiness:** Work across AI security, safety, reliability, and robustness, including the tools, permissions, context, memory, execution, and human-control boundaries of autonomous systems.',
      '**Real-world deployment:** Study of how autonomous systems plan, use tools, execute multi-step workflows, and can be evaluated for trustworthy deployment beyond model-only behavior.',
    ],
  },
  {
    role: 'Security Research Intern',
    org: 'Huawei Research, Data and Privacy Protection Lab',
    employmentType: 'Full-time',
    location: 'Düsseldorf, North Rhine-Westphalia, Germany · On-site',
    period: 'February 2026 to August 2026',
    duration: '7 months',
    type: 'employment',
    typeLabel: 'Internship',
    logoFallback: 'Huawei',
    logo: {
      src: getImage('Experience/Huawei/Huawei_Logo_Light.webp'),
      darkSrc: getImage('Experience/Huawei/Huawei_Logo_Dark.webp'),
      alt: 'Huawei logo',
      href: 'https://www.huawei.com/',
    },
    mediaLinks: [
      {
        src: getImage('Experience/Huawei/Dusseldorf.webp'),
        alt: 'Huawei city research center',
        href: 'https://huaweiresearchcentergermanyaustria.teamtailor.com/departments/trustworthy-technology-and-engineering-laboratory-heisenberg-research-center',
      },
      {
        src: getImage('Experience/Huawei/Huawei_img.webp'),
        alt: 'Huawei research and development',
        href: 'https://www.huawei.com/en/corporate-information/research-development',
      },
    ],
    bullets: [
      '**Privacy-enhancing technologies:** I researched data minimization, anonymous authentication, secure credentials, and privacy-preserving, policy-scoped authorization at Huawei Research, Data and Privacy Protection Lab.',
      '**Policy-based anonymous tokens:** For my Master’s thesis, I specified, implemented, and evaluated a protocol under a post-quantum security target. The goal is least-disclosure authorization, unlinkability, and local derivation of policy tokens, rather than cryptography in isolation.',
      '**Application to Agentic AI workflows:** I designed an authorization architecture in which trusted host components mediate model-proposed tool calls and select among anonymous, identity-bound, and step-up authorization for tools, APIs, and MCP servers. The architecture is analyzed, not deployed or benchmarked end to end.',
      '**Measured trade-offs:** At the evaluated endpoint, the policy-bound construction added 16.8% client redemption time including local derivation, 22.4% proof size, and 16.4% verifier time. These are artifact-level results rather than an end-to-end deployment benchmark.',
      '**Operational cost model:** In an illustrative same-primitive comparison, one tag-independent master credential became cheaper than repeated ordinary-token issuance from two policy-token uses onward, at 1,040.052 ms versus 1,264.948 ms for two uses.',
      '**Research paper:** I co-authored *A Post-Quantum-Compatible Generic Construction of Policy-Based Anonymous Tokens*, submitted to PKC 2027, covering correctness, freshness, unforgeability, and unlinkability under the stated building-block assumptions.',
    ],
  },
  {
    role: 'Undergraduate Researcher - Software Security',
    org: 'Università degli Studi del Sannio-Benevento',
    location: 'Benevento, Campania, Italy · On-site',
    period: 'January 2024 to June 2024',
    duration: '6 months',
    type: 'research',
    logoFallback: 'UniSannio',
    logo: {
      src: getImage('Education/Unisannio/Unisannio_Logo.webp'),
      alt: 'Università degli Studi del Sannio logo',
      href: 'https://www.unisannio.it/',
    },
    mediaLinks: [
      {
        src: getImage('Education/Unisannio/Benevento.webp'),
        alt: 'Benevento, home of Università degli Studi del Sannio',
        href: 'https://www.unisannio.it/',
      },
      {
        src: getImage('Education/Unisannio/Zeonodo.webp'),
        alt: 'Public archive for Extracting Equivocal Behaviours from Trusted Systems',
        href: 'https://zenodo.org/records/19262869',
      },
    ],
    bullets: [
      'Conducted undergraduate cybersecurity research for my Bachelor’s thesis, **"Extracting Equivocal Behaviours from Trusted Systems"**, focusing on software transparency, behavioral analysis, and software supply chain security.',
      'The main idea was simple: **trusted software does not always behave exactly as users expect.** Legitimate applications can perform actions that are also commonly associated with malware, without those actions necessarily being malicious. I investigated these ambiguous actions, known as Equivocal Software Behaviours (ESBs), and their possible impact on user security and privacy.',
      '**Multi-sandbox pipeline:** I developed a modular, asynchronous, multithreaded Python tool integrating Hybrid Analysis, VirusTotal, and ANY.RUN, then normalized their JSON reports across Windows 10 and 11 environments where supported.',
      '**Behavioral taxonomy:** I mapped observations from 60 reviewed MITRE ATT&CK techniques into a 12-category taxonomy of Equivocal Software Behaviours.',
      '**Study scope and result:** I analyzed 36 widely downloaded goodware binaries across ten software categories. System and resource discovery appeared in 100% of the analyzed systems, showing why vendor reputation alone is insufficient evidence of safe runtime behavior.',
      '**Reusable analysis:** I produced structured JSON data and Pandas/Seaborn visualizations to make behavior comparable across sandbox outputs.',
    ],
  },
];

export const experience = withCardImageMeta(experienceEntries);

const leadershipEntries = [
  {
    role: 'Agentic AI Security Initiative Member',
    org: 'OWASP GenAI Security Project',
    location: 'Remote',
    period: 'July 2026 to Present',
    duration: '2 months',
    type: 'community',
    typeLabel: 'Initiative',
    logoFallback: 'OWASP',
    logo: {
      src: getImage('Leadership/OWASP/OWASP_GenAI_Logo.webp'),
      alt: 'OWASP GenAI Security Project logo',
      href: 'https://genai.owasp.org/',
    },
    mediaLinks: [
      {
        src: getImage('Leadership/OWASP/Agentic_Architectures.webp'),
        alt: 'OWASP GenAI Security Project Top 10 for Agentic Applications',
        href: 'https://genai.owasp.org/2025/12/09/owasp-top-10-for-agentic-applications-the-benchmark-for-agentic-security-in-the-age-of-autonomous-ai/',
      },
      {
        src: getImage('Leadership/OWASP/OWASP_GenAI_Brand.webp'),
        alt: 'Official OWASP GenAI Security Project brand',
        href: 'https://genai.owasp.org/branding/',
        fit: 'contain',
        surface: 'light',
      },
    ],
    bullets: [
      '**Initiative membership:** I participate in the OWASP GenAI Security Project with a focus on its Agentic AI Security Initiative.',
      '**Initiative scope:** The community develops open guidance around risks and mitigations for LLM applications, autonomous agents, memory, tools, APIs, MCP integrations, multi-step workflows, governance, testing, and secure deployment.',
      '**Professional direction:** I joined to follow current agentic-security risks, learn from practitioners, and participate in the community around open threat guidance for agentic systems.',
    ],
  },
  {
    role: 'Technical Operations & Partnerships',
    org: 'Mu Nu Chapter of IEEE-Eta Kappa Nu',
    location: 'Turin, Piedmont, Italy · On-site',
    period: 'April 2025 to June 2026',
    duration: '1 year 3 months',
    type: 'operations',
    logoFallback: 'Mu Nu',
    logo: {
      src: getImage('Leadership/MuNu/MuNu_Logo.webp'),
      alt: 'Mu Nu chapter logo',
      href: 'https://hkn.ieee.org/hkn-chapters/all-chapters/mu-nu-chapter',
    },
    mediaLinks: [
      {
        src: getImage('Leadership/MuNu/Turin.webp'),
        alt: 'Turin and Mu Nu chapter context',
        href: 'https://www.dauin.polito.it/en/news/(idnews)/22552',
      },
      {
        src: getImage('Leadership/MuNu/MuNu_Img.webp'),
        alt: 'Mu Nu chapter page',
        href: 'https://hkn.ieee.org/hkn-chapters/all-chapters/mu-nu-chapter',
      },
    ],
    bullets: [
      'Contributing to the **Mu Nu Chapter of IEEE-Eta Kappa Nu** (IEEE-HKN), supporting technical operations, event organization, and collaboration with industry partners.',
      'My work focuses on the technical and organizational side of the chapter’s activities, helping create events and initiatives that connect students with the engineering community.',
      'Coordinated technical infrastructure, logistics, and on-site support for 5+ STEM events with 150 to 250 participants.',
      'Supported university and industry events and initiatives involving companies including ARM, NXP, and STMicroelectronics.',
      'Assisted with event infrastructure, technical setup, and real-time operational support.',
      'In 2025, I represented Mu Nu at the **IEEE-HKN International Hackathon**, where our team won **1st place internationally** with **Budget HQ**.',
      'Budget HQ is a full-stack financial management platform for IEEE-HKN chapters. I contributed to its development and secure design, including TOTP-based 2FA, JWT sessions with HTTP-only cookies, RBAC, parameterized PostgreSQL queries, and Dockerized deployment.',
    ],
  },
];

export const leadership = withCardImageMeta(leadershipEntries);

const educationEntries = [
  {
    degree: 'Master of Science, Cybersecurity Engineering',
    institution: 'Politecnico di Torino',
    location: 'Turin, Italy',
    period: 'September 2024 to October 2026 expected',
    grade: 'GPA 29.48/30',
    levelLabel: "Master's degree",
    logoFallback: 'PoliTo',
    logo: {
      src: getImage('Education/PoliTo/Polito_Logo.webp'),
      alt: 'Politecnico di Torino logo',
      href: 'https://www.polito.it/',
    },
    mediaLinks: [
      {
        src: getImage('Education/PoliTo/Castello_Vale.webp'),
        alt: 'Politecnico di Torino city and campus context',
        href: 'https://www.polito.it/en/education/master-s-degree-programmes/cybersecurity-engineering',
      },
    ],
    description:
      '**MSc Cyber Security Engineering (LM-32).** An English-taught, ECSO-aligned programme spanning systems, network, application, hardware, AI, cryptography, forensics, verification, and cybersecurity governance.',
    highlights: [
      '**Systems security research:** Triaged 60 eBPF vulnerability patches and analyzed five Linux 6.8 cases from source to runtime, confirming one verifier taint-tracking bypass and one bounded 54-byte intra-packet overflow without claiming kernel RCE or privilege escalation.',
      '**AI for cybersecurity:** Trained and evaluated neural, graph, sequence, anomaly-detection, and transformer pipelines. Selected results include 0.82 test macro F1 for the strongest malware models, 92% anomaly recall, and a shortcut-learning test in which Brute Force recall fell from 94% to 5% after one destination-port pattern changed.',
      '**Applied security engineering:** Built work across secure web authorization, VPN architectures, GNSS spoofing analysis, digital forensics, QEMU emulation, FreeRTOS, MPU concepts, and ARM Cortex-M systems.',
      '**Master’s research at Huawei:** Researched policy-based anonymous tokens for privacy-preserving authorization at Huawei Research, Data and Privacy Protection Lab. The work covered scoped policy, quota, endpoint, and tool-call checks, and studied how the privacy-enhancing technology could be applied to authorization in Agentic AI workflows.',
    ],
    courses: [
      { name: 'Information Systems Security', code: '02TYMUV', grade: '29/30' },
      { name: 'Networks & Cloud Technologies and Security', code: '01NXIUV', grade: '30L/30' },
      { name: 'Machine Learning for Networking', code: '01DSMUV', grade: '27/30' },
      { name: 'Computer Architectures and Operating Systems', code: '01GYKUV', grade: '30/30' },
      { name: 'Hardware & Wireless Security', code: '01GYSUV', grade: '30L/30' },
      { name: 'Cryptography', code: '06LPYUV', grade: '30L/30' },
      { name: 'Web Applications', code: '01GYOUV', grade: '30L/30' },
      { name: 'Advanced Information Systems Security', code: '02GYYUV', grade: '30L/30' },
      { name: 'AI and Cybersecurity', code: '01GYZUV', grade: '30L/30' },
      { name: 'Security Verification and Testing', code: '02TYAUV', grade: '30L/30' },
      { name: 'Cybersecurity Laws and Regulations', code: '01GZBUV', grade: '27/30' },
      { name: 'Computer Forensics and Cyber Crime Analysis', code: '01GZDUV', grade: '30L/30' },
    ],
  },
  {
    degree: 'Bachelor of Engineering, Computer Engineering',
    institution: 'Universita degli Studi del Sannio-Benevento',
    location: 'Benevento, Italy',
    period: 'September 2021 to June 2024',
    grade: '101/110',
    levelLabel: "Bachelor's degree",
    logoFallback: 'Unisannio',
    logo: {
      src: getImage('Education/Unisannio/Unisannio_Logo.webp'),
      alt: 'Universita degli Studi del Sannio logo',
      href: 'https://www.unisannio.it/',
    },
    mediaLinks: [
      {
        src: getImage('Education/Unisannio/Benevento.webp'),
        alt: 'Unisannio city and course context',
        href: 'https://unisannio.coursecatalogue.cineca.it/corsi/2026/10050',
      },
      {
        src: getImage('Education/Unisannio/Zeonodo.webp'),
        alt: 'Zenodo publication record',
        href: 'https://zenodo.org/records/19262869',
      },
    ],
    description:
      '**BSc in Computer Science Engineering (L-8).** Built foundations across software engineering, computer systems, networking, data, and cybersecurity, graduating with a final grade of 101/110.',
    highlights: [
      '**Bachelor’s thesis:** Designed and implemented a system for extracting Equivocal Software Behaviours from trusted applications through reproducible multi-sandbox runtime analysis.',
      '**Analysis pipeline:** Built an asynchronous multithreaded Python orchestrator for Hybrid Analysis, VirusTotal, and ANY.RUN, then mapped observations from 60 reviewed MITRE ATT&CK techniques into a 12-category behavioral taxonomy.',
      '**Study outcome:** Analyzed 36 widely downloaded goodware binaries across ten software categories. System and resource discovery appeared in 100% of the analyzed systems, illustrating why trusted status alone does not fully explain runtime behavior.',
      '**Public research record:** The thesis, dataset, analysis, and limitations are archived on Zenodo with DOI 10.5281/zenodo.19262869.',
    ],
  },
];

export const education = withCardImageMeta(educationEntries);

const achievementEntries = [
  {
    title: '2nd Place Overall - Hack Apertus 2026',
    subtitle: 'Team Stregoni - Bern Economic Development Agency challenge winner',
    date: 'October 2026',
    type: 'award',
    link: 'https://github.com/Spaghetti-Overflow/hack-apertus-stregoni',
    linkLabel: 'View B2Bern project',
    logoFallback: 'HA',
    logo: {
      src: getImage('Achievements/Hack-Apertus/Hack_Apertus_Mark.svg'),
      alt: 'Hack Apertus event logo',
      href: 'https://hackapertus.ch/',
    },
    mediaLinks: [
      {
        src: b2BernAwardImage,
        alt: 'Official Hack Apertus announcement: Stregoni, 2nd place overall',
        href: b2BernAwardImage,
        fit: 'contain',
      },
      {
        src: b2BernPresentationImage,
        alt: 'Team Stregoni presenting B2Bern at Hack Apertus in Liebefeld',
        href: b2BernPresentationImage,
      },
      {
        src: b2BernTeamWorkImage,
        alt: 'Team Stregoni working together during the hackathon',
        href: b2BernTeamWorkImage,
      },
    ],
    description:
      'Won the Bern Economic Development Agency challenge track and placed **2nd overall** at Hack Apertus in Liebefeld, Bern. Our four-person team built **B to Bern**, an Apertus-powered research navigator with hybrid retrieval, evidence assessment, and source-backed reporting in approximately 24 hours. Awarded **CHF 2,500** plus additional prizes, including an invitation to showcase the project at **DINAconCH**.',
  },
  {
    title: 'VitaeContext Open-Source Release',
    subtitle: '8 skills, 11 agent environments, and a stateless MCP server',
    date: 'April 2026',
    type: 'open-source',
    link: 'https://vitaecontext.github.io/',
    linkLabel: 'Open project',
    logo: {
      src: getImage('Achievements/vitaecontext/logo.png'),
      alt: 'VitaeContext logo',
      href: 'https://vitaecontext.github.io/',
    },
    mediaLinks: [
      {
        src: getImage('Achievements/vitaecontext/preview.png'),
        alt: 'VitaeContext project preview',
        href: 'https://github.com/vitaecontext/vitaecontext',
        fit: 'contain',
      },
    ],
    description:
      'Co-created an MIT-licensed, local-first career-context framework with eight focused skills and adapters for 11 agent environments. Its zero-external-dependency MCP server exposes four resources, three tools, and four reusable prompts over stdio JSON-RPC 2.0.',
  },
  {
    title: 'Top 60 (57th/2000 teams) AI Agents Challenge',
    subtitle: 'team spaghetti-overflow - 57th place globally',
    date: 'April 2026',
    type: 'competition',
    link: 'https://challenges.reply.com/challenges/ai-agent/home/',
    linkLabel: 'Open challenge',
    logoFallback: 'Reply',
    logo: {
      src: getImage('Achievements/Reply_CTF/Reply_Logo.webp'),
      alt: 'Reply Challenge logo',
      href: 'https://challenges.reply.com/challenges/ai-agent/home/',
    },
    mediaLinks: [
      {
        src: getImage('Achievements/Reply_AI_Agents/AI_Agents_Reply.webp'),
        alt: 'Reply AI Agents challenge visual',
        href: 'https://challenges.reply.com/challenges/ai-agent/home/',
      },
    ],
    description:
      'Built a ReAct-based multi-agent system with LangChain, LangGraph, and Langfuse for real-time fraud detection, ranking 57th/2,000 teams (top 3%) after tuning recursion limits, token budgets, temperature, and review flow under contest constraints.',
  },
  {
    title: '1st Place - IEEE-HKN International Hackathon 2025',
    subtitle: 'IEEE-HKN-Budget-Hack-2025',
    date: '2025',
    type: 'award',
    link: 'https://github.com/RenatoMignone/IEEE-HKN-Budget-Hack-2025',
    logoFallback: 'HKN',
    logo: {
      src: getImage('Achievements/IEEE-HKN-Hackathon/IEEE-HKN_Logo.webp'),
      alt: 'IEEE-HKN logo',
      href: 'https://hkn.ieee.org/',
    },
    mediaLinks: [
      {
        src: getImage('Achievements/IEEE-HKN-Hackathon/IEEE-Hackathon_Img.webp'),
        alt: 'IEEE-HKN Hackathon visual',
        href: 'https://hkn.ieee.org/alumni-news/2026/02/engineering-a-shared-future-the-2025-ieee-hkn-global-hackathon',
      },
      {
        src: getImage('Achievements/IEEE-HKN-Hackathon/Hackathon_Certificate.webp'),
        alt: 'IEEE-HKN Hackathon certificate',
        href: '/Achievements/files/IEEE-HKN_Hackathon.pdf',
      },
    ],
    description:
      'Built Budget HQ with React, Node.js, PostgreSQL, JWT HTTP-only cookies, TOTP 2FA, RBAC middleware, and Dockerized deployment for a secure chapter-finance workflow.',
  },
  {
    title: '88th Place (Top 100) - Reply Hack The Code 2025',
    subtitle: 'Score: 56,196,106 pts - algorithmic + CTF',
    date: 'March 2025',
    type: 'competition',
    logoFallback: 'Reply',
    logo: {
      src: getImage('Achievements/Reply_CTF/Reply_Logo.webp'),
      alt: 'Reply Challenge logo',
      href: 'https://challenges.reply.com/tamtamy/challenges/category/coding',
    },
    mediaLinks: [
      {
        src: getImage('Achievements/Reply_CTF/Reply_Hack_The_Code_Certificate.webp'),
        alt: 'Reply Hack The Code certificate',
        href: '/Achievements/files/ReplyHackTheCodeChallenge2025_Certificate.pdf',
      },
    ],
    description:
      'Placed in the top 100 by combining algorithmic optimization, contest pacing, and CTF-style problem solving across the Reply scoring format.',
  },
  {
    title: 'GNU/Linux Advanced Certificate',
    subtitle: 'WEEE Open / NetStudent / open@polito',
    date: 'May 2025',
    type: 'cert',
    logoFallback: 'PoliTo',
    logo: {
      src: getImage('Achievements/GNU_Linux/Polito_Logo.webp'),
      alt: 'Politecnico di Torino logo',
      href: 'https://www.polito.it/',
    },
    mediaLinks: [
      {
        src: getImage('Achievements/GNU_Linux/GNU_Certificate.webp'),
        alt: 'GNU/Linux advanced certificate',
        href: '/Achievements/files/Linux_Advanced.pdf',
      },
    ],
    description:
      'Covered GNU/Linux administration, shell workflows, system tooling, and open-source collaboration through the WEEE Open / NetStudent / open@polito course track.',
  },
  {
    title: 'GNU/Linux Base Certificate',
    subtitle: 'Politecnico di Torino',
    date: 'January 2025',
    type: 'cert',
    logoFallback: 'PoliTo',
    logo: {
      src: getImage('Achievements/GNU_Linux/Polito_Logo.webp'),
      alt: 'Politecnico di Torino logo',
      href: 'https://www.polito.it/',
    },
    description:
      'Completed the GNU/Linux base course covering Linux fundamentals, shell workflows, and system usage foundations.',
  },
  {
    title: 'Cambridge B2 First (FCE)',
    subtitle: 'B2 certified - Credential ID C7109952',
    date: 'June 2024',
    type: 'cert',
    logoFallback: 'Cambridge',
    logo: {
      src: getImage('Achievements/B2_Certificate/Cambridge_Logo.webp'),
      alt: 'Cambridge English logo',
      href: 'https://www.cambridgeenglish.org/exams-and-tests/first/',
    },
    mediaLinks: [
      {
        src: getImage('Achievements/B2_Certificate/Cambridge_Logo.webp'),
        alt: 'Cambridge B2 First credential',
        href: 'https://www.cambridgeenglish.org/exams-and-tests/first/',
      },
    ],
  },
];

export const achievements = withCardImageMeta(achievementEntries);
