const markdownModules = import.meta.glob('../resources/Projects/*/README.md', {
  query: '?raw',
  import: 'default',
});

const projectImageModules = import.meta.glob(
  [
    '../resources/Projects/**/*.{png,jpg,jpeg,gif,webp,avif,svg,PNG,JPG,JPEG,GIF,WEBP,AVIF,SVG}',
    '../resources/Projects/**/.*/**/*.{png,jpg,jpeg,gif,webp,avif,svg,PNG,JPG,JPEG,GIF,WEBP,AVIF,SVG}',
  ],
  {
    eager: true,
    import: 'default',
  }
);

function isRelativeReference(reference) {
  return (
    Boolean(reference) &&
    !reference.startsWith('http://') &&
    !reference.startsWith('https://') &&
    !reference.startsWith('mailto:') &&
    !reference.startsWith('#') &&
    !reference.startsWith('data:') &&
    !reference.startsWith('/')
  );
}

function splitReference(reference) {
  let pathname = reference;
  let search = '';
  let hash = '';

  const hashIndex = pathname.indexOf('#');
  if (hashIndex !== -1) {
    hash = pathname.slice(hashIndex);
    pathname = pathname.slice(0, hashIndex);
  }

  const queryIndex = pathname.indexOf('?');
  if (queryIndex !== -1) {
    search = pathname.slice(queryIndex);
    pathname = pathname.slice(0, queryIndex);
  }

  return { pathname, search, hash };
}

function normalizeProjectPath(pathname) {
  let normalized = pathname.trim();

  while (normalized.startsWith('./')) {
    normalized = normalized.slice(2);
  }

  return normalized;
}

function toGitHubRawReference(reference, github, githubBranch = 'main') {
  const { pathname, search, hash } = splitReference(reference);
  const normalizedPath = normalizeProjectPath(pathname);

  if (!normalizedPath || !github) {
    return reference;
  }

  const match = github.match(/^https?:\/\/github\.com\/([^/]+)\/([^/?#]+)/i);
  if (!match) {
    return reference;
  }

  const owner = match[1];
  const repository = match[2].replace(/\.git$/i, '');
  const encodedPath = encodeURI(normalizedPath);

  return `https://raw.githubusercontent.com/${owner}/${repository}/${githubBranch}/${encodedPath}${search}${hash}`;
}

function resolveProjectImageReference(folderName, reference, github, githubBranch = 'main') {
  if (!isRelativeReference(reference)) {
    return reference;
  }

  const { pathname, search, hash } = splitReference(reference);
  const normalizedPath = normalizeProjectPath(pathname);
  const key = `../resources/Projects/${folderName}/${normalizedPath}`;
  const resolved = projectImageModules[key];

  if (!resolved) {
    if (github) {
      return toGitHubRawReference(reference, github, githubBranch);
    }
    return null;
  }

  return `${resolved}${search}${hash}`;
}

function toGitHubReference(reference, github, githubBranch = 'main') {
  const { pathname, search, hash } = splitReference(reference);
  const normalizedPath = normalizeProjectPath(pathname);

  if (!normalizedPath) {
    return github;
  }

  const cleanPath = normalizedPath.replace(/\/+$/, '');
  const isDirectory = normalizedPath.endsWith('/') || !cleanPath.split('/').pop().includes('.');
  const route = isDirectory ? 'tree' : 'blob';
  const encodedPath = encodeURI(cleanPath);

  if (!encodedPath) {
    return `${github}/${route}/${githubBranch}${search}${hash}`;
  }

  return `${github}/${route}/${githubBranch}/${encodedPath}${search}${hash}`;
}

function resolveLinkReference(folderName, reference, github, githubBranch = 'main') {
  if (!isRelativeReference(reference) || !github) {
    return reference;
  }

  const { pathname, search, hash } = splitReference(reference);
  const normalizedPath = normalizeProjectPath(pathname);
  const localImage = projectImageModules[`../resources/Projects/${folderName}/${normalizedPath}`];

  if (localImage) {
    return `${localImage}${search}${hash}`;
  }

  return toGitHubReference(reference, github, githubBranch);
}

function rewriteMarkdownReferences(folderName, markdown, github, githubBranch = 'main') {
  let rewritten = markdown;

  // Markdown image syntax: ![alt](path)
  rewritten = rewritten.replace(/!\[([^\]]*)\]\(([^)\s]+)([^)]*)\)/g, (full, alt, src, trailing) => {
    const resolved = resolveProjectImageReference(folderName, src, github, githubBranch);
    if (!resolved || resolved === src) {
      return full;
    }

    return `![${alt}](${resolved}${trailing || ''})`;
  });

  // Markdown link syntax: [label](path) (excluding image entries)
  rewritten = rewritten.replace(/\[([^\]]+)\]\(([^)\s]+)([^)]*)\)/g, (full, label, href, trailing, offset, source) => {
    if (offset > 0 && source[offset - 1] === '!') {
      return full;
    }

    const resolved = resolveLinkReference(folderName, href, github, githubBranch);
    if (!resolved || resolved === href) {
      return full;
    }

    return `[${label}](${resolved}${trailing || ''})`;
  });

  // Inline HTML image tags: <img src="path" ...>
  rewritten = rewritten.replace(/<img([^>]*?)src=(['"])(.*?)\2([^>]*)>/gi, (full, before, quote, src, after) => {
    const resolved = resolveProjectImageReference(folderName, src, github, githubBranch);
    if (!resolved || resolved === src) {
      return full;
    }

    return `<img${before}src=${quote}${resolved}${quote}${after}>`;
  });

  // Inline HTML anchor tags: <a href="path" ...>
  rewritten = rewritten.replace(/<a([^>]*?)href=(['"])(.*?)\2([^>]*)>/gi, (full, before, quote, href, after) => {
    const resolved = resolveLinkReference(folderName, href, github, githubBranch);
    if (!resolved || resolved === href) {
      return full;
    }

    return `<a${before}href=${quote}${resolved}${quote}${after}>`;
  });

  return rewritten;
}

function getMarkdown(folderName, github, githubBranch = 'main') {
  const key = `../resources/Projects/${folderName}/README.md`;
  const loadMarkdown = markdownModules[key];

  if (!loadMarkdown) {
    return '# Not found\nNo README available for this project.';
  }

  return loadMarkdown().then((markdown) => rewriteMarkdownReferences(folderName, markdown, github, githubBranch));
}

export async function loadProjectMarkdown(projectKey, github, githubBranch) {
  return getMarkdown(projectKey, github, githubBranch);
}

function getGitHubPreviewImage(github) {
  if (!github) {
    return null;
  }

  const match = github.match(/^https?:\/\/github\.com\/([^/]+)\/([^/?#]+)/i);
  if (!match) {
    return null;
  }

  const owner = match[1];
  const repository = match[2].replace(/\.git$/i, '');

  return `https://opengraph.githubassets.com/1/${owner}/${repository}`;
}

import vitaeContextPreview from '../resources/images/Achievements/vitaecontext/preview.png';
import secureAgentsPreview from '../resources/images/Achievements/from-llms-to-secure-agents/preview.png';
import b2BernAwardPreview from '../resources/Projects/B-to-Bern/assets/stregoni-second-place.webp';

export const projects = [
  {
    key: 'B-to-Bern',
    routePath: '/projects/B-to-Bern/',
    name: 'B to Bern (B2Bern)',
    category: 'open-source',
    tags: ['agentic AI', 'Apertus v1.5 70B', 'LangGraph', 'LangChain', 'tool calling', 'hybrid RAG', 'EmbeddingGemma 2', 'pgvector', 'evidence grounding'],
    summary:
      'I co-built **B to Bern (B2Bern)**, an **award-winning agentic AI research navigator** connecting companies with source-backed expertise across Bern\'s research ecosystem.',
    preview:
      'At **Hack Apertus 2026**, our team took **2nd place overall** and won the Bern Economic Development Agency challenge track. We engineered an **Apertus v1.5 70B / LangGraph** pipeline that interprets company needs, coordinates web research and hybrid RAG over public institutional sources, assesses evidence for company fit, and produces a cited, human-reviewed **Why Bern?** report.',
    github: 'https://github.com/Spaghetti-Overflow/hack-apertus-stregoni',
    previewImage: b2BernAwardPreview,
    previewImageAlt: 'Hack Apertus Liebefeld 2026: 2nd place overall, Team Stregoni',
    previewImageFit: 'contain',
    previewBg: 'bg-[#101b33]',
  },
  {
    key: 'From-LLMs-to-Secure-Agents',
    routePath: '/projects/From-LLMs-to-Secure-Agents/',
    name: 'From LLMs to Secure Agents',
    category: 'open-source',
    tags: ['agentic AI', 'AI security', 'threat model', 'MCP security', 'reference architecture', 'Astro', 'Python CLI'],
    summary:
      'I am building **From LLMs to Secure Agents**, a deep, visual, source-grounded guide to understanding complete agentic AI systems and learning how to secure them across 209 ordered units and two learning passes.',
    preview:
      'I designed the **two-pass architecture (Understand first, Secure second)**, modular Python CLI toolkit for token-optimized autonomous agent authoring, deterministic web ingestion, and static documentation site deployed with Astro and Starlight. Covers trust boundaries, tool authorization, prompt injection, and secure reference architectures.',
    github: 'https://github.com/RenatoMignone/From-LLMs-to-Secure-Agents',
    homepage: 'https://renatomignone.github.io/From-LLMs-to-Secure-Agents/',
    previewImage: secureAgentsPreview,
    previewImageAlt: 'From LLMs to Secure Agents: Core Purpose and Mental Model',
    previewImageFit: 'contain',
    previewBg: 'bg-[#fcf7e9] dark:bg-[#1a1713]',
  },
  {
    key: 'VitaeContext',
    routePath: '/projects/VitaeContext/',
    name: 'VitaeContext',
    category: 'open-source',
    tags: ['agent skills', 'context engineering', 'MCP server', 'VitaeGraph', 'Claude Code', 'Codex', 'Gemini CLI', 'OpenCode', 'npm'],
    summary:
      'I co-created **VitaeContext** (formerly AgentKit SEO), an MIT-licensed open-source framework and MCP server that turns verified career context into scoped instructions for AI agents.',
    preview:
      'I worked on the **context-routing, VitaeGraph structured memory, and native MCP server integration** for a portable framework with eight focused skills and adapters for 11 agent environments. The zero-external-dependency MCP server exposes four resources, three tools, and four reusable prompts while preserving evidence boundaries and deterministic context retrieval.',
    github: 'https://github.com/vitaecontext/vitaecontext',
    homepage: 'https://vitaecontext.github.io/',
    previewImage: vitaeContextPreview,
    previewImageAlt: 'VitaeContext multi-provider agent skill framework and MCP server preview',
    previewImageFit: 'contain',
  },
  {
    key: 'AI_Agent_Hackathon',
    routePath: '/projects/AI_Agent_Hackathon/',
    name: 'AI Agents - Reply Code Challenge 2026',
    category: 'ctf',
    tags: ['LangChain', 'LangGraph', 'Langfuse', 'ReAct', 'multi-agent', 'fraud detection', 'token budget'],
    summary:
      'I built a **ReAct-based multi-agent system** for the Reply Code Challenge 2026, finishing 57th globally out of 2000 teams.',
    preview:
      'I developed a **fraud-detection agent stack** with LangChain and Langfuse, then tuned recursion depth, token use, and sampling settings to balance accuracy, cost, and latency under a tight contest budget.',
    github: 'https://github.com/RenatoMignone/AI_Agents_Hackathon',
  },
  {
    key: 'AI-Driven-Threat-Detection-Research',
    name: 'AI-Driven Threat Detection',
    category: 'research',
    tags: ['ML', 'PyTorch', 'BERT', 'UniXcoder', 'GNN', 'anomaly detection', 'malware detection'],
    summary:
      'I trained and evaluated **neural, graph, anomaly-detection, and transformer models** across four security use cases: malware, network flows, unseen attacks, and tactic detection.',
    preview:
      'I trained and evaluated a **multi-model detection pipeline** across network flows, malware API traces, unseen attacks, and shell-command tactic attribution. Selected results include **0.82 test macro F1** for the strongest malware models and **92% anomaly recall**, alongside shortcut-learning and minority-class analyses.',
    github: 'https://github.com/RenatoMignone/AI-Driven-Threat-Detection-Research',
  },
  {
    key: 'Linux-eBPF-Verifier-Bypass-Research',
    name: 'Linux-eBPF-Verifier-Bypass-Research',
    category: 'research',
    tags: ['kernel', 'eBPF', 'exploit', 'Linux', 'verifier internals', 'XDP', 'kernel hardening'],
    summary:
      'I triaged **60 eBPF vulnerability patches** and analyzed five Linux 6.8 cases from source to runtime without overstating bounded findings as privilege escalation.',
    preview:
      'I built evidence chains across source, bytecode, verifier logs, translated instructions, and runtime traces. The analysis confirmed one taint-tracking bypass and one bounded **54-byte intra-packet overflow**; neither established kernel RCE or privilege escalation.',
    github: 'https://github.com/RenatoMignone/Linux-eBPF-Verifier-Bypass-Research',
    githubBranch: 'master',
  },
  {
    key: 'ARIA_Computer_Forensics_Game',
    name: 'ARIA - Forensics Agent',
    category: 'research',
    tags: ['AI', 'forensics', 'adversarial', 'game', 'hallucination defense', 'evidence validation'],
    summary:
      'I developed an **AI-resistant investigator workflow** for a computer forensics game focused on evidence validation and hallucination detection.',
    preview:
      'I built an **investigation workflow** where players inspect five evidence types and assess supported and hallucinated AI claims against chain-of-custody ground truth. An evidence-review gate prevents verdicts before raw artifacts are inspected.',
    github: 'https://github.com/RenatoMignone/ARIA_Computer_Forensics_Game',
  },
  {
    key: 'Equivocal-Behaviour-Tool-Thesis',
    routePath: '/projects/Equivocal-Behaviour-Tool-Thesis/',
    name: 'Equivocal Behaviour Tool Thesis',
    category: 'research',
    tags: ['malware analysis', 'supply chain security', 'MITRE ATT&CK', 'sandboxing', 'VirusTotal', 'ANY.RUN', 'Python'],
    summary:
      'I built an **asynchronous sandbox-analysis tool** for my BSc thesis to detect equivocal behaviours in trusted Windows software.',
    preview:
      'I designed a multithreaded Python CLI that integrates Hybrid Analysis, VirusTotal, and ANY.RUN, then mapped 12 Equivocal Software Behaviours from 60 MITRE ATT&CK Enterprise techniques. The thesis analyzed 36 SourceForge goodware binaries and was published on Zenodo.',
    github: 'https://github.com/RenatoMignone/Equivocal-Behaviour-Tool-Thesis',
  },
  {
    key: 'SSH-Shell-Attacks',
    name: 'SSH Attack Analysis',
    category: 'research',
    tags: ['ML', 'NLP', 'honeypot', 'MITRE ATT&CK', 'threat intelligence', 'sequence modeling'],
    summary:
      'I analyzed roughly **230,000 SSH honeypot sessions** with ML and NLP models to classify attacker intent and map MITRE ATT&CK tactics.',
    preview:
      'I built preprocessing and evaluation pipelines for **seven intent categories** using classical ML, clustering, and BERT representations. Supervised and frozen-BERT classifiers reached about **0.99 weighted F1** on the dataset while remaining weaker on rare behavior.',
    github: 'https://github.com/RenatoMignone/SSH-Shell-Attacks',
  },
  {
    key: 'Cryptography',
    name: 'Cryptographic Implementations',
    category: 'coursework',
    tags: ['C', 'Python', 'OpenSSL', 'CTF', 'cryptanalysis', 'applied crypto'],
    summary:
      'I implemented **symmetric and asymmetric primitives** in C and Python, then validated designs through cryptanalysis and CTF challenges.',
    preview:
      'I implemented **core cryptographic primitives and protocol exercises** in C and Python, then stress-tested them through cryptanalysis and CTF-style break/fix challenges. It bridges formal concepts with hands-on attacker thinking.',
    github: 'https://github.com/RenatoMignone/Cryptography',
  },
  {
    key: 'Secure-Timeout-System-NXPS32K3X8EVB',
    name: 'Secure Timeout - NXP S32K3',
    category: 'coursework',
    tags: ['embedded', 'C', 'NXP', 'hardware security', 'FreeRTOS', 'watchdog', 'QEMU'],
    summary:
      'I added an **NXP S32K358EVB machine model to QEMU**, ported a FreeRTOS workload, and used a multi-task timeout application to validate the emulated board and peripherals.',
    preview:
      'I implemented custom QEMU initialization for memory, clocks, NVIC, LPUART, and PIT timers, then ported FreeRTOS and built event, monitoring, and alert tasks. The MPU study documents an adaptation route rather than claiming a completed MPU port.',
    github: 'https://github.com/RenatoMignone/Secure-Timeout-System-NXPS32K3X8EVB',
  },
  {
    key: 'SoftEtherVPN',
    name: 'SoftEther VPN Guardian',
    category: 'coursework',
    tags: ['VPN', 'GNS3', 'Wireshark', 'IPSec', 'TLS', 'Docker', 'network forensics'],
    summary:
      'I deployed and evaluated **IPSec and TLS VPN architectures** with SoftEther, including packet-level verification and protocol trade-off analysis.',
    preview:
      'I designed and compared **IPSec and TLS VPN topologies** in GNS3 using Cisco routers and Dockerized endpoints, then verified IKE/ESP security associations, TLS handshakes, NAT traversal, SecureNAT assignment, and protocol trade-offs with Wireshark and SoftEther logs.',
    github: 'https://github.com/RenatoMignone/SoftEther-VPN-Guardian',
  },
  {
    key: 'Wireless-Security-Labs',
    routePath: '/projects/Wireless-Security-Labs/',
    name: 'Wireless Security Labs',
    category: 'coursework',
    tags: ['wireless security', 'GNSS', 'spoofing detection', 'MATLAB', 'Wireshark', 'iperf', 'Android'],
    summary:
      'I worked on **wireless security labs** covering GNSS spoofing analysis and repeatable WiFi throughput experiments.',
    preview:
      'I processed Android GNSS measurements for pseudorange and spoofing analysis, then ran WiFi goodput experiments with iperf, tcpdump, and Wireshark across Ethernet, WiFi, and mixed scenarios with repeated min/max/average/std-dev reporting.',
    github: 'https://github.com/WDCSecure/LabGNSS',
  },
  {
    key: 'WebApp_Project',
    name: 'Cybersecurity Forum App',
    category: 'coursework',
    tags: ['React', 'Node.js', 'TOTP', 'OWASP', 'RBAC', 'sessions', 'SQLite'],
    summary:
      'I built a **full-stack forum** with secure authentication, TOTP 2FA, RBAC authorization, and OWASP-aligned backend patterns.',
    preview:
      'I developed a **security-first full-stack forum** with server-enforced role and ownership checks, session-based authentication, TOTP-gated admin moderation, salted scrypt password verification, parameterized SQLite queries, and anonymous comments.',
    github: 'https://github.com/RenatoMignone/WebApp_Project',
  },
  {
    key: 'team9-spaghetti-overflow',
    name: 'Spaghetti Overflow',
    category: 'ctf',
    tags: ['CTF', 'hackathon', '1st place', 'full-stack', 'fintech', 'Docker'],
    summary:
      'I co-developed **Budget HQ**, the IEEE-HKN International Hackathon 2025 winning project, securing **1st place globally**.',
    preview:
      'I co-built **Budget HQ**, a fintech-focused web platform created during the IEEE-HKN Global Hackathon where we secured **1st place worldwide**. The delivery balanced rapid product iteration with secure full-stack engineering.',
    github: 'https://github.com/RenatoMignone/IEEE-HKN-Budget-Hack-2025',
  },
].map((project) => ({
  ...project,
  preview: project.preview || project.summary,
  previewImage: project.previewImage || getGitHubPreviewImage(project.github),
  previewImageAlt: project.previewImageAlt || `${project.name} GitHub repository preview`,
  previewImageWidth: project.previewImageWidth || 1200,
  previewImageHeight: project.previewImageHeight || 630,
}));
