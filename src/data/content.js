export const profile = {
  name: 'Renato Mignone',
  headline:
    'Security Researcher Intern | MEng Cybersecurity Engineering | IEEE-HKN | Post Quantum Cryptography | AI Security | Agentic AI',
  headlineItems: [
    {
      label: 'Security Researcher Intern',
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
      label: 'Post Quantum Cryptography',
    },
    {
      label: 'AI Security, Agentic AI',
    },
  ],
  location: 'Dusseldorf, Germany',
  locationHref: 'https://www.google.com/maps/place/Dusseldorf,+Germany/',
  relocationNote: 'Always open to relocation for new experiences.',
  status: 'Open to opportunities',
  currentRole:
    'Bridging rigorous security research with real-world engineering.',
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

export const bio = `My passion for **cybersecurity** began at **Unisannio**, where my thesis research on malware analysis and software supply chain security focused on uncovering hidden behaviours in trusted systems.

That path led me to **Politecnico di Torino** for an MEng in Cybersecurity Engineering, where I built a broad foundation across **cryptography**, **network security**, **hardware security**, **wireless security**, **kernel security**, **AI-driven threat detection**, and **web application security** - deliberately broad, because understanding the full attack surface is what makes a security engineer effective.

From there, I moved to **Huawei Research in Dusseldorf**, working on privacy-preserving technologies and post-quantum secure authentication, applying cryptographic research to challenges that will matter as infrastructure evolves.

Whether the problem is **vulnerability research**, **secure system design**, **threat analysis**, or **applied cryptography**, I am drawn to work at the intersection of rigorous theory and real-world impact.

I also have a growing interest in **agentic AI systems** and their security and implications: trust boundaries, orchestration risk, model-to-tool attack surfaces, and resilient-by-design deployment patterns.

Outside work, I am a **sport enthusiast** with a passion for basketball and the outdoors, always drawn to new landscapes and open spaces.`;

export const aboutOverview = {
  focusedOn: [
    'Post-Quantum Cryptography',
    'AI agentic security interest',
  ],
  journey: [
    "Started at Università degli Studi del Sannio researching malware analysis and supply-chain security, then moved to Politecnico di Torino for an MSc spanning cryptography, kernel security, and AI-driven threat detection.",
    "Now at Huawei Research in Düsseldorf, working on next-generation privacy-preserving technologies and post-quantum cryptographic protocols - challenges that will remain relevant long after today's infrastructure evolves.",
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
      'blind signatures',
      'zero-knowledge proofs (ZKP)',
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
      'GNN, RNN/LSTM, FFNN',
      'transformers (BERT, UniXcoder)',
      'adversarial ML',
      'agentic AI security and architecture',
      'model-to-tool attack surface analysis',
      'LLM workflow trust boundaries',
    ],
  },
  {
    title: 'Agentic AI Systems',
    items: [
      'agentic workflow design and orchestration',
      'multi-agent system architecture',
      'ReAct-based agent systems (LangChain, Langfuse)',
      'context engineering and prompt design',
      'Claude Code and AI-assisted development',
      'LLM API integration (Gemini)',
      'coding agent pipelines and tooling',
    ],
  },
  {
    title: 'Programming',
    items: [
      'Python (multithreading, automation, ML/AI)',
      'C/C++ (systems, cryptographic implementations)',
      'Bash and SQL',
      'Java and JavaScript',
      'Rust (PQC and cryptographic libraries)',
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
    role: 'Security Engineer Intern (Post Quantum Crypto. Research)',
    org: 'Huawei - Contract',
    location: 'Dusseldorf, North Rhine-Westphalia, Germany - On-site',
    period: 'Mar 2026 - Present - 2 mos',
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
      'At Huawei Research, I contribute to **post-quantum cryptographic protocols** and **privacy-preserving technologies**, with a focus on secure credentials and anonymous authentication.',
    bullets: [
      '**Research scope:** hash-based and lattice-based signature schemes (NIST PQC standards), zero-knowledge proofs, and multi-party computation targeting deployable quantum-resistant architectures.',
      '**Applied design:** privacy-preserving solutions for real-world identity and access-control use cases.',
      '**Key areas:** Post-Quantum Cryptography, Zero-Knowledge Proofs, Anonymous Credentials, Privacy-Enhancing Technologies, MPC, NIST PQC (FIPS 205).',
    ],
  },
  {
    role: 'Lifetime Inducted Member',
    org: 'IEEE-Eta Kappa Nu - Full-time',
    location: 'Mu Nu Chapter, Politecnico di Torino',
    period: 'Dec 2025 - Present - 5 mos',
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
      '**Key Achievement:** **1st Place Winner, IEEE-HKN International Hackathon (2025).** Led development on "Budget HQ," a full-stack financial management web app for chapter treasurers, securing 1st place globally out of the international network. Awarded a Certificate of Achievement by the central American leadership.',
      '**Technical details and security architecture:**',
      '**Security Implementation:** Integrated TOTP-based two-factor authentication (2FA) and JSON Web Tokens (JWT) via secure HTTP-only cookies.',
      '**Access Control:** Designed a strict Role-Based Access Control (RBAC) middleware system to isolate administrative privileges from standard user actions.',
      '**Stack Architecture:** Deployed a full-stack React/Node.js backend with PostgreSQL, utilizing parameterized queries and secure coding practices.',
      '**DevOps & Infrastructure:** Engineered a fully Dockerized deployment orchestrating two communicating Alpine Linux containers, enabling a seamless, single-command launch environment.',
    ],
  },
  {
    role: 'Logistics and Fundraising',
    org: 'Mu Nu Chapter of IEEE-Eta Kappa Nu',
    location: 'Turin, Piedmont, Italy - On-site',
    period: 'Apr 2025 - Present - 1 yr 1 mo',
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
      'IEEE-Eta Kappa Nu, the IEEE Honor Society, brings together top students from select fields, fostering academic and professional excellence. Mu Nu Chapter drives innovation in the STEM community by organizing hackathons, IT-themed competitions, and engaging events.',
    bullets: [
      '**Core contributions highlighting infrastructure and leadership:**',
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
      'My training is grounded in **applied security research**, not only theoretical coursework.',
    highlights: [
      '**Kernel vulnerability research:** I performed a deep security analysis of Linux kernel 6.8 eBPF verifier logic and developed PoC exploits for 5 confirmed vulnerabilities.',
      '**AI for cybersecurity:** I engineered a multi-model threat detection suite and reached 98.1% malware classification accuracy using GNN, RNN, and FFNN models.',
      '**NLP-based detection:** I built a MITRE ATT&CK tactic classifier with BERT and UniXcoder to map bash command sequences to adversary tactics.',
      '**Post-quantum cryptography:** I am researching post-quantum secure policy-based anonymous authentication tokens for my thesis at Huawei (FIPS 204/205).',
    ],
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
        'My capstone addressed **software supply chain attacks** by identifying undocumented or malicious behaviours hidden in trusted software and validating findings with reproducible sandbox-based analysis.',
    },
  },
];

export const education = withCardImageMeta(educationEntries);

const achievementEntries = [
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
      'Built a ReAct-based multi-agent system with LangChain and Langfuse for real-time fraud detection, then tuned recursion limits, token budgets, and temperature to improve efficiency under contest constraints.',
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
    period: 'April 2024 - Present',
    details:
      'Member with organisational responsibilities focused on technical operations, partner coordination, and infrastructure support for chapter events.',
  },
];
