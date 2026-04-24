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

export const projects = [
  {
    key: 'AI_Agent_Hackathon',
    routePath: '/projects/AI_Agent_Hackathon/',
    name: 'AI Agents - Reply Code Challenge 2026',
    category: 'ctf',
    tags: ['LangChain', 'Langfuse', 'ReAct', 'multi-agent', 'fraud detection', 'token budget', 'prompt tuning'],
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
    tags: ['ML', 'PyTorch', 'BERT', 'GNN', 'anomaly detection', 'malware detection', 'intrusion detection'],
    summary:
      'I built a **multi-model defense suite** using FFNNs, GNNs, and transformers for malware, intrusion, and command-tactic detection.',
    preview:
      'I designed and benchmarked a **multi-model defense pipeline** combining FFNNs, GNNs, and transformers across malware triage, intrusion alerting, and tactic attribution. It highlights model behavior under noisy data and practical deployment trade-offs for SOC workflows.',
    github: 'https://github.com/RenatoMignone/AI-Driven-Threat-Detection-Research',
  },
  {
    key: 'Linux-eBPF-Verifier-Bypass-Research',
    name: 'Linux-eBPF-Verifier-Bypass-Research',
    category: 'research',
    tags: ['kernel', 'eBPF', 'exploit', 'Linux', 'verifier internals', 'XDP', 'kernel hardening'],
    summary:
      'I researched **Linux eBPF verifier bypass techniques** and translated static candidates into practical exploitation workflows.',
    preview:
      'I investigated **verifier edge cases** and mapped bypass candidates to reproducible exploitability conditions in controlled labs. The work connects kernel internals with hardening guidance and realistic attacker paths.',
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
    key: 'SSH-Shell-Attacks',
    name: 'SSH Attack Analysis',
    category: 'research',
    tags: ['ML', 'NLP', 'honeypot', 'MITRE ATT&CK', 'threat intelligence', 'sequence modeling'],
    summary:
      'I analyzed **230k SSH attack sessions** from honeypots with ML and NLP models to classify attacker intent and map ATT&CK tactics.',
    preview:
      'I processed **230k SSH honeypot sessions** with NLP and sequence models to classify attacker intent and map behavior to ATT&CK techniques. The pipeline is built for analyst readability and downstream threat-intel use.',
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
      'I engineered a **secure timeout and watchdog mechanism** on NXP S32K3 with FreeRTOS, validating behavior on hardware and in QEMU loops. The work prioritizes reliability under fault scenarios and secure embedded timing.',
    github: 'https://github.com/RenatoMignone/Secure-Timeout-System-NXPS32K3X8EVB',
  },
  {
    key: 'SoftEtherVPN',
    name: 'SoftEther VPN Lab',
    category: 'coursework',
    tags: ['VPN', 'networking', 'Wireshark', 'IPSec', 'TLS', 'network forensics'],
    summary:
      'I deployed and evaluated **IPSec and TLS VPN architectures** with SoftEther, including packet-level verification and protocol trade-off analysis.',
    preview:
      'I designed and compared **IPSec and TLS VPN lab topologies** in SoftEther, then inspected traffic with Wireshark to validate handshake and tunnel behavior. The final analysis documents security and performance trade-offs.',
    github: 'https://github.com/RenatoMignone/SoftEther-VPN-LabActivity',
  },
  {
    key: 'WebApp_Project',
    name: 'Cybersecurity Forum App',
    category: 'coursework',
    tags: ['React', 'Node.js', 'TOTP', 'OWASP', 'RBAC', 'JWT', 'PostgreSQL'],
    summary:
      'I built a **full-stack forum** with secure authentication, TOTP 2FA, RBAC authorization, and OWASP-aligned backend patterns.',
    preview:
      'I developed a **security-first full-stack forum** with RBAC authorization, JWT-backed sessions, and TOTP-based 2FA. Backend patterns were aligned to OWASP guidance with a focus on practical abuse resistance.',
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
