const b2BernAwardImage = 'project:B-to-Bern/assets/stregoni-second-place.webp';
const b2BernPresentationImage = 'project:B-to-Bern/assets/presentation.webp';
const b2BernTeamWorkImage = 'project:B-to-Bern/assets/team-work.webp';

export const profile = {
  name: 'Renato Mignone',
  focusTitle: 'AI Safety & Security.',
  roleTitle: 'AI Safety Research Engineer',
  siteTitle: 'Renato Mignone | AI Safety Research Engineer',
  currentRole: 'AI Safety Research Engineer at Huawei Finland R&D in Helsinki, Finland, starting in January 2027. I focus on the safety and security of AI agents.',
  journey: 'Benevento → Turin → Düsseldorf → Zurich → Helsinki',
  backgroundSummary: 'Renato Mignone’s path from Benevento and Turin in Italy to Düsseldorf in Germany, Zurich in Switzerland and Huawei Finland R&D in Helsinki, Finland.',
  labHistory: 'From September to December 2026, I worked with the Agentic Systems Lab at ETH Zurich on the security of adaptive AI agents.',
  experienceSummary: 'AI safety at Huawei Finland R&D in Helsinki from January 2027, adaptive agents with the Agentic Systems Lab at ETH Zurich and privacy research in Düsseldorf.',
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
};

export const bio = `I’m from **Benevento, Italy**, where I studied Computer Engineering at the University of Sannio. I moved to **Turin** for my MSc in Cybersecurity Engineering at Politecnico di Torino and graduated in October 2026 with **110/110 cum laude**.

I spent six months at **Huawei Research in Düsseldorf, Germany**, working on privacy-preserving authorization for [my master’s thesis](https://webthesis.biblio.polito.it/42426/?template=default). I explored how AI agents could prove they have permission to use a tool while revealing as little personal information as possible.

I then worked with the **Agentic Systems Lab at ETH Zurich** in Switzerland. I studied how a misleading observation can affect an agent’s next decision and even which evidence it looks for.

In January 2027, I start my role as an **AI Safety Research Engineer** with the **Cloud Content Security Lab** at **Huawei Finland R&D** in **Helsinki, Finland**.`;

function getImage(relativePath) { return relativePath; }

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

const experienceEntries = [
  {
    role: profile.roleTitle,
    org: 'Huawei Finland R&D',
    location: 'Helsinki, Finland',
    period: 'January 2027 to Present',
    type: 'research',
    typeLabel: 'Research & Engineering',
    logoFallback: 'Huawei',
    logo: {
      src: getImage('Experience/Huawei/Huawei_Logo_Light.webp'),
      darkSrc: getImage('Experience/Huawei/Huawei_Logo_Dark.webp'),
      alt: 'Huawei logo',
      href: 'https://www.huawei.com/',
    },
    mediaLinks: [
      {
        src: getImage('Experience/Huawei/Helsinki.webp'),
        alt: 'Helsinki, Finland',
        href: 'https://www.hel.fi/en',
      },
      {
        src: getImage('Experience/Huawei/Huawei_Finland_img.webp'),
        alt: 'Huawei office interior',
        href: 'https://www.huawei.com/en/corporate-information/research-development',
      },
    ],
    bullets: [
      'AI safety and security research in the **Cloud Content Security Lab**, with a focus on the reliability of AI agents.',
    ],
  },
  {
    role: 'Security Researcher - Adaptive Agents',
    org: 'Agentic Systems Lab at ETH Zurich',
    location: 'Zürich, Switzerland',
    period: 'September 2026 to December 2026',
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
        src: getImage('Experience/AgenticSystemsLab/ETH_Zurich_Campus.webp'),
        alt: 'ETH Zürich main building and city campus',
        href: 'https://www.agenticsystemslab.org/',
      },
      {
        src: getImage('Experience/AgenticSystemsLab/Agentic_Systems_Lab_Logo.svg'),
        alt: 'Official Agentic Systems Lab wordmark',
        href: 'https://www.agenticsystemslab.org/',
        fit: 'contain',
      },
    ],
    bullets: [
      'Worked with the **Agentic Systems Lab at ETH Zurich** on how errors propagate in adaptive AI agents.',
      '**Research question:** How can a manipulated observation affect an agent’s later decisions and the evidence it chooses to acquire?',
      '**Research approach:** Developed threat models and experimental methodology to study how observation manipulation influences agent decisions, evidence acquisition, and recovery.',
    ],
  },
  {
    role: 'Security Research Intern',
    org: 'Huawei Research, Data and Privacy Protection Lab',
    employmentType: 'Full-time',
    location: 'Düsseldorf, North Rhine-Westphalia, Germany · On-site',
    period: 'February 2026 to August 2026',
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
      '**Evaluation:** Studied the computational and communication costs of policy-scoped authorization, separating protocol-level evaluation from a proposed agent-to-tool architecture.',
      '**Research paper:** I co-authored *A Post-Quantum-Compatible Generic Construction of Policy-Based Anonymous Tokens*, covering correctness, freshness, unforgeability, and unlinkability under the stated building-block assumptions.',
    ],
  },
  {
    role: 'Undergraduate Researcher - Software Security',
    org: 'Università degli Studi del Sannio-Benevento',
    location: 'Benevento, Campania, Italy · On-site',
    period: 'January 2024 to June 2024',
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
      'Contributed to the **Mu Nu Chapter of IEEE-Eta Kappa Nu** (IEEE-HKN), supporting technical operations, event organization, and collaboration with industry partners.',
      'My work focused on the technical and organizational side of the chapter’s activities, helping create events and initiatives that connect students with the engineering community.',
      'Coordinated technical infrastructure, logistics, and on-site support for 5+ STEM events with 150 to 250 participants.',
      'Supported university and industry events and initiatives involving companies including ARM, NXP, and STMicroelectronics.',
      'Inducted as a lifetime IEEE-HKN member in December 2025; the technical operations role ended in June 2026.',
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
    period: 'September 2024 to October 2, 2026',
    grade: '110/110 cum laude · GPA 29.48/30',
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
      '**[Master’s research at Huawei](https://webthesis.biblio.polito.it/42426/?template=default):** Researched policy-based anonymous tokens for privacy-preserving authorization at Huawei Research, Data and Privacy Protection Lab. The work covered scoped policy, quota, endpoint, and tool-call checks, and studied how the privacy-enhancing technology could be applied to authorization in Agentic AI workflows.',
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
