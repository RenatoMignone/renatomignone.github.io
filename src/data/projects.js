const markdownModules = import.meta.glob('../resources/Projects/*/README.md', {
  query: '?raw',
  import: 'default',
});

const projectImageModules = import.meta.glob(
  '../resources/Projects/**/*.{png,jpg,jpeg,gif,webp,avif,svg,PNG,JPG,JPEG,GIF,WEBP,AVIF,SVG}',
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

function resolveProjectImageReference(folderName, reference) {
  if (!isRelativeReference(reference)) {
    return reference;
  }

  const { pathname, search, hash } = splitReference(reference);
  const normalizedPath = normalizeProjectPath(pathname);
  const key = `../resources/Projects/${folderName}/${normalizedPath}`;
  const resolved = projectImageModules[key];

  if (!resolved) {
    return null;
  }

  return `${resolved}${search}${hash}`;
}

function toGitHubReference(reference, github) {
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
    return `${github}/${route}/main${search}${hash}`;
  }

  return `${github}/${route}/main/${encodedPath}${search}${hash}`;
}

function resolveLinkReference(folderName, reference, github) {
  const projectImageReference = resolveProjectImageReference(folderName, reference);
  if (projectImageReference) {
    return projectImageReference;
  }

  if (!isRelativeReference(reference) || !github) {
    return reference;
  }

  return toGitHubReference(reference, github);
}

function rewriteMarkdownReferences(folderName, markdown, github) {
  let rewritten = markdown;

  // Markdown image syntax: ![alt](path)
  rewritten = rewritten.replace(/!\[([^\]]*)\]\(([^)\s]+)([^)]*)\)/g, (full, alt, src, trailing) => {
    const resolved = resolveProjectImageReference(folderName, src);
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

    const resolved = resolveLinkReference(folderName, href, github);
    if (!resolved || resolved === href) {
      return full;
    }

    return `[${label}](${resolved}${trailing || ''})`;
  });

  // Inline HTML image tags: <img src="path" ...>
  rewritten = rewritten.replace(/<img([^>]*?)src=(['"])(.*?)\2([^>]*)>/gi, (full, before, quote, src, after) => {
    const resolved = resolveProjectImageReference(folderName, src);
    if (!resolved || resolved === src) {
      return full;
    }

    return `<img${before}src=${quote}${resolved}${quote}${after}>`;
  });

  return rewritten;
}

function getMarkdown(folderName, github) {
  const key = `../resources/Projects/${folderName}/README.md`;
  const loadMarkdown = markdownModules[key];

  if (!loadMarkdown) {
    return '# Not found\nNo README available for this project.';
  }

  return loadMarkdown().then((markdown) => rewriteMarkdownReferences(folderName, markdown, github));
}

export async function loadProjectMarkdown(projectKey, github) {
  return getMarkdown(projectKey, github);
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

export const projects = [
  {
    key: 'From-LLMs-to-Secure-Agents',
    routePath: '/projects/From-LLMs-to-Secure-Agents/',
    name: 'From LLMs to Secure Agents',
    category: 'research',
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
      'I worked on the **context-routing, VitaeGraph structured memory, and native MCP server integration** for a portable agent-skill framework across Claude Code, Codex, Gemini CLI, Antigravity, and OpenCode. The project reached **1,200+ npm downloads in its first 30 days** and enforces strict evidence boundaries and deterministic context retrieval.',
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
    github: 'https://github.com/RenatoMignone/AI-Agents-Reply-Hackathon',
  },
  {
    key: 'AI-Driven-Threat-Detection-Research',
    name: 'AI-Driven Threat Detection',
    category: 'research',
    tags: ['ML', 'PyTorch', 'BERT', 'UniXcoder', 'GNN', 'anomaly detection', 'malware detection'],
    summary:
      'I built a **four-repo AI security research hub** using FFNNs, GNNs, RNNs, autoencoders, and transformers for malware, intrusion, anomaly, and tactic detection.',
    preview:
      'I designed and benchmarked a **multi-model defense pipeline** across network-flow classification, malware API-sequence analysis, unsupervised intrusion detection, and Bash command tactic attribution. Reported experiments include **98.1% malware accuracy**, **97.5% network-flow accuracy**, and **95% anomaly precision**.',
    github: 'https://github.com/RenatoMignone/AI-Driven-Threat-Detection-Research',
  },
  {
    key: 'Linux-eBPF-Verifier-Bypass-Research',
    name: 'Linux-eBPF-Verifier-Bypass-Research',
    category: 'research',
    tags: ['kernel', 'eBPF', 'exploit', 'Linux', 'verifier internals', 'XDP', 'kernel hardening'],
    summary:
      'I researched **Linux 6.8 eBPF verifier bypass techniques**, narrowing 60+ candidates into 5 confirmed local privilege-escalation case studies.',
    preview:
      'I investigated **verifier edge cases** and mapped bypass candidates to reproducible exploitability conditions with C/eBPF PoCs, Python/Scapy/raw-socket triggers, QEMU, GDB, bpftool, verifier logs, and XDP execution paths.',
    github: 'https://github.com/RenatoMignone/Linux-eBPF-Verifier-Bypass-Research',
  },
  {
    key: 'ARIA_Computer_Forensics_Game',
    name: 'ARIA - Forensics Agent',
    category: 'research',
    tags: ['AI', 'forensics', 'adversarial', 'game', 'hallucination defense', 'evidence validation'],
    summary:
      'I developed an **AI-resistant investigator workflow** for a computer forensics game focused on evidence validation and hallucination detection.',
    preview:
      'I built an **investigation workflow** where AI-generated output must pass evidence-grounded checks before acceptance. The project emphasizes hallucination resistance, adversarial prompt robustness, and reproducible validation logic for forensic tasks.',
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
      'I analyzed **233,035 SSH attack sessions** from honeypots with ML and NLP models to classify attacker intent and map ATT&CK tactics.',
    preview:
      'I processed **233,035 SSH honeypot sessions**, including 90,026 Base64-obfuscated payloads, then trained TF-IDF, Bag-of-Words, Random Forest, SVM, Doc2Vec, and BERT classifiers for 7 ATT&CK-derived tactic categories.',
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
      'I ported and validated a **secure timeout and watchdog system** on the NXP S32K3X8EVB with FreeRTOS and emulation-driven testing.',
    preview:
      'I engineered a **secure timeout and watchdog mechanism** on NXP S32K3 with FreeRTOS, custom startup/linker code, UART, timer handling, MPU-oriented memory protection, and QEMU build/run/debug loops for a 5-person university team.',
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
    tags: ['React', 'Node.js', 'TOTP', 'OWASP', 'RBAC', 'JWT', 'SQLite'],
    summary:
      'I built a **full-stack forum** with secure authentication, TOTP 2FA, RBAC authorization, and OWASP-aligned backend patterns.',
    preview:
      'I developed a **security-first full-stack forum** with RBAC authorization, JWT-backed sessions, TOTP-based admin 2FA, salted password hashing, parameterized SQLite queries, anonymous comments, and React/Express routing aligned to OWASP guidance.',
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
