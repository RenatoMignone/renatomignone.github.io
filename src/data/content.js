export const profile = {
  name: 'Renato Mignone',
  headline:
    'Security Research Engineer | Agentic AI Security Direction | AI-Driven Threat Detection | Post-Quantum Privacy',
  headlineItems: [
    {
      label: 'Security Research Engineer Intern',
      orgLabel: '@Huawei',
      orgHref: 'https://www.huawei.com/',
    },
    {
      label: 'MEng Cybersecurity Engineering',
      orgLabel: '@PoliTo',
      orgHref: 'https://www.polito.it/',
    },
    {
      label: 'IEEE-HKN',
      href: 'https://hkn.ieee.org/',
    },
    {
      label: 'Post-Quantum Privacy',
    },
    {
      label: 'Agentic AI & Cybersecurity',
    },
  ],
  location: 'Dusseldorf, Germany',
  locationHref: 'https://www.google.com/maps/place/Dusseldorf,+Germany/',
  relocationNote: 'Always open to relocation for new experiences.',
  status: 'Open to opportunities from Sept 2026',
  currentRole:
    'Security researcher building toward agentic AI and cybersecurity from applied cryptography, privacy, systems security, and AI-driven detection foundations.',
  avatarUrl: 'https://avatars.githubusercontent.com/u/126204555?v=4',
  avatarAlt: 'Renato Mignone profile photo',
  avatarWidth: 256,
  avatarHeight: 256,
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
  footer: '@ Huawei Data Privacy Lab',
};

export const bio = `I am a **security researcher** with applied foundations in **post-quantum cryptography**, **privacy-preserving systems**, **Linux/kernel security**, and **AI-driven threat detection**. My current direction is the intersection of **agentic AI and cybersecurity**: using agents to strengthen security workflows while studying how agentic systems can be made more auditable, permission-aware, and resistant to unsafe tool use.

My path started at **Universita degli Studi del Sannio**, where my BSc thesis investigated equivocal behaviours in trusted Windows software through sandbox-based malware and supply-chain security analysis. At **Politecnico di Torino**, I built a broad MEng foundation across **cryptography**, **network/cloud security**, **hardware security**, **wireless security**, **kernel security**, **security verification**, **AI for cybersecurity**, and **web application security**.

At **Huawei Research in Dusseldorf**, I research **post-quantum policy-based anonymous tokens** for privacy-preserving authorization. My thesis work extends anonymous-token ideas toward policy, quota, endpoint, and tool-call checks where a verifier can confirm a scoped authorization fact without learning a stable user identity or issuance history.

Alongside that work, I have built projects in **Linux eBPF verifier analysis**, **AI-driven threat detection**, **SSH honeypot tactic classification**, **secure web applications**, **digital forensics training**, and **agentic AI security architecture** (including the **From LLMs to Secure Agents** guide and **VitaeContext**). I co-created **VitaeContext** (formerly AgentKit SEO), an open-source agent-skill framework and MCP server that reached 1,200+ npm downloads in its first 30 days.

The connecting thread is security research that stays practical: evidence-first analysis, reproducible tooling, measured tradeoffs, and careful boundaries between what is verified today and what I am building toward next.

Outside work, I am a **sport enthusiast** with a passion for basketball and the outdoors, always drawn to new landscapes and open spaces.`;

export const aboutOverview = {
  focusedOn: [
    'Post-Quantum Privacy & Anonymous Authorization',
    'Agentic AI and Cybersecurity',
    'AI-Driven Threat Detection',
  ],
  journey: [
    "Started at Universita degli Studi del Sannio researching malware analysis and software supply-chain security, then moved to Politecnico di Torino for an MSc spanning cryptography, kernel security, AI-driven threat detection, wireless security, hardware security, and secure web systems.",
    "Now at Huawei Research in Düsseldorf, working on post-quantum policy-based anonymous tokens for privacy-preserving authorization, with a thesis connection to AI-era tool gateways and scoped access control.",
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
    role: 'Security Engineer Intern / Security Research Engineer',
    org: 'Huawei Research - Contract',
    location: 'Dusseldorf, North Rhine-Westphalia, Germany - On-site',
    period: 'Feb 2026 - Sep 2026 expected',
    type: 'contract',
    typeLabel: 'Internship',
    logoFallback: 'Huawei',
    logo: {
      src: getImage('Experience/Huawei/Huawei_Logo.webp'),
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
    summary:
      'At Huawei Research / Huawei Data Privacy Lab, I research **post-quantum policy-based anonymous tokens** for privacy-preserving authorization, anonymous credentials, and AI-era access-control problems.',
    bullets: [
      '**Protocol engineering:** Extended a Rust-based post-quantum anonymous-token framework from plain anonymous tokens to policy-bound tokens, adding Dilithium-based issuance and tag-bound authorization logic.',
      '**Privacy-preserving access control:** Designed token flows for policy, quota, endpoint, and tool-call checks where verifiers confirm scoped authorization without learning a stable user identity, master credential, or issuance history.',
      '**Measured overhead:** Evaluated the policy layer against a plain-token baseline: +31.1% trace width, +22.4% proof size, about 2x constraint-evaluation time, and +16.4% public verification time.',
      '**Agentic-AI connection:** Mapped policy-based anonymous tokens to MCP/tool/API gateway authorization, positioning them as a privacy-preserving complement to OAuth for non-account-specific policy checks.',
    ],
  },
  {
    role: 'Lifetime Inducted Member',
    org: 'IEEE-Eta Kappa Nu - Full-time',
    location: 'Mu Nu Chapter, Politecnico di Torino',
    period: 'Dec 2025 - Present',
    type: 'honor',
    typeLabel: 'Honor Society',
    logoFallback: 'HKN',
    logo: {
      src: getImage('Experience/IEEE-HKN/IEEE-HKN_Logo.webp'),
      alt: 'IEEE Eta Kappa Nu logo',
      href: 'https://hkn.ieee.org/',
    },
    mediaLinks: [
      {
        src: getImage('Experience/IEEE-HKN/Piscata.webp'),
        alt: 'IEEE HKN city and chapter context',
        href: 'https://hkn.ieee.org/',
      },
      {
        src: getImage('Experience/IEEE-HKN/IEEE-HKN_Hackathon.webp'),
        alt: 'IEEE HKN global hackathon 2025',
        href: 'https://hkn.ieee.org/alumni-news/2026/02/engineering-a-shared-future-the-2025-ieee-hkn-global-hackathon',
      },
    ],
    summary:
      'Inducted into the IEEE Honor Society, an international network reserved for top-performing engineering students and professionals demonstrating exceptional academic excellence, leadership, and character.',
    bullets: [
      '**Key achievement:** **1st Place Winner, IEEE-HKN International Hackathon 2025.** Led Budget HQ, a secure chapter-finance platform for IEEE-HKN treasurers.',
      '**Security implementation:** Integrated TOTP-based two-factor authentication and JWT sessions via secure HTTP-only cookies.',
      '**Access control:** Designed RBAC middleware isolating admin, treasurer, and member workflows.',
      '**Stack architecture:** Built with React, Node.js/Express, PostgreSQL, parameterized queries, Dockerized services, and finance-oriented export/reporting flows.',
    ],
  },
  {
    role: 'Logistics and Fundraising',
    org: 'Mu Nu Chapter of IEEE-Eta Kappa Nu',
    location: 'Turin, Piedmont, Italy - On-site',
    period: 'Apr 2025 - Present',
    type: 'operations',
    typeLabel: 'Student Organization',
    logoFallback: 'Mu Nu',
    logo: {
      src: getImage('Experience/MuNu/MuNu_Logo.webp'),
      alt: 'Mu Nu chapter logo',
      href: 'https://hkn.ieee.org/chapters/list-of-chapters/',
    },
    mediaLinks: [
      {
        src: getImage('Experience/MuNu/Turin.webp'),
        alt: 'Turin and Mu Nu chapter context',
        href: 'https://www.dauin.polito.it/en/news/(idnews)/22552',
      },
      {
        src: getImage('Experience/MuNu/MuNu_Img.webp'),
        alt: 'Mu Nu chapter page',
        href: 'https://hkn.ieee.org/hkn-chapters/all-chapters/mu-nu-chapter',
      },
    ],
    summary:
      'I support technical operations, logistics, partner coordination, and infrastructure for IEEE-HKN Mu Nu events at Politecnico di Torino.',
    bullets: [
      '**Technical Infrastructure & Logistics:** Coordinated 5+ STEM events (150-250 participants), managing logistics, network infrastructure, and real-time support.',
      '**Corporate Events:** Organized and executed major university events in collaboration with industry leaders including ARM, NXP, and STMicroelectronics.',
    ],
  },
];

export const experience = withCardImageMeta(experienceEntries);

const educationEntries = [
  {
    degree: 'Master of Engineering, Cybersecurity Engineering',
    institution: 'Politecnico di Torino',
    defaultExpanded: true,
    location: 'Turin, Italy',
    period: 'Sep 2024 - Oct 2026',
    grade: 'GPA 29.48/30',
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
    note: '**MSc Cyber Security Engineering (LM 32).** English-taught, ECSO-aligned curriculum.',
    description:
      'My training is grounded in **applied security research**, with a 29.48/30 GPA and a thesis on post-quantum policy-based anonymous tokens at Huawei Research.',
    highlights: [
      '**Kernel vulnerability research:** I performed a deep security analysis of Linux kernel 6.8 eBPF verifier logic and developed PoC exploits for 5 confirmed vulnerabilities.',
      '**AI for cybersecurity:** I engineered a multi-model threat detection suite with FFNN, GNN, RNN, autoencoder, BERT, and UniXcoder pipelines, including reported 98.1% malware accuracy and 97.5% network-flow accuracy.',
      '**NLP-based detection:** I mapped SSH/Bash command sessions to MITRE ATT&CK tactics using classical ML, Doc2Vec, BERT, and UniXcoder experiments.',
      '**Wireless and hardware security:** I completed labs across GNSS spoofing analysis, WiFi measurement, NXP S32K3 emulation, FreeRTOS, MPU concepts, QEMU, and ARM Cortex-M workflows.',
      '**Post-quantum thesis:** I am researching post-quantum policy-based anonymous tokens for privacy-preserving authorization, including scoped policy, quota, endpoint, and tool-call checks.',
    ],
    thesis: {
      title: 'Post-Quantum Policy-Based Anonymous Tokens: Design, Implementation, and Policy-Layer Overhead Evaluation',
      summary:
        'My thesis compares a plain anonymous-token baseline with a policy-bound variant to isolate the overhead of tag-bound authorization and unlinkability in a post-quantum proof framework.',
    },
  },
  {
    degree: 'Bachelor of Engineering, Computer Engineering',
    institution: 'Universita degli Studi del Sannio-Benevento',
    location: 'Benevento, Italy',
    period: 'Sep 2021 - Jun 2024',
    grade: '101/110',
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
    note: '**BSc in Computer Science Engineering (L-8).**',
    description:
      '**Thesis research:** Extracting Equivocal Behaviours from Trusted Systems.',
    highlights: [
      '**Sandbox orchestration engineering:** I designed and implemented an asynchronous multithreaded Python orchestrator to coordinate Hybrid Analysis, VirusTotal, and ANY.RUN sandbox analysis across Windows 10 and 11.',
      '**Behavioral taxonomy mapping:** I defined and mapped 12 Equivocal Software Behaviours directly to the MITRE ATT&CK Enterprise Matrix.',
      '**Detection outcome:** I detected system reconnaissance and advanced OS utility exploitation in 100% of analyzed trusted systems, exposing silent telemetry and hidden attack vectors.',
    ],
    thesis: {
      title: 'Extracting Equivocal Behaviours from Trusted Systems',
      summary:
        'My capstone addressed **software supply chain security** by identifying undocumented or malicious behaviours hidden in trusted software and validating findings with reproducible sandbox-based analysis. The work is publicly archived on Zenodo with DOI 10.5281/zenodo.19262869.',
    },
  },
];

export const education = withCardImageMeta(educationEntries);

const achievementEntries = [
  {
    title: 'VitaeContext Open-Source Release',
    subtitle: 'co-created agent-skill framework & MCP server - 1,200+ npm downloads in 30 days',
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
      'Co-created an MIT-licensed agent-context-engineering framework and Model Context Protocol (MCP) server that exports provider-scoped skills for Claude Code, Codex, Gemini CLI, Antigravity, and OpenCode from one verified source of professional truth.',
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
    subtitle: 'team9-spaghetti-overflow',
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
    subtitle: 'Score 172 - Speaking C1',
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

export const extracurriculars = [
  {
    title: 'IEEE-HKN Honor Society, Mu Nu Chapter',
    period: 'April 2025 - Present',
    details:
      'Member with organisational responsibilities focused on technical operations, partner coordination, logistics, fundraising, and infrastructure support for chapter events.',
  },
];
