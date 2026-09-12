import { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import Sidebar from './components/Sidebar';
import Tabs from './components/Tabs';
import About from './components/About';
import Blog from './components/Blog';
import BlogPost from './components/BlogPost';
import Experience from './components/Experience';
import LeadershipCommunity from './components/LeadershipCommunity';
import ProjectList from './components/ProjectList';
import Education from './components/Education';
import Achievements from './components/Achievements';
import NotFound from './components/NotFound';
import {
  profile,
  bio,
  aboutOverview,
  aboutBanner,
  skillGroups,
  experience,
  leadership,
  education,
  achievements,
} from './data/content';
import { blogPostBySlug, blogPosts } from './data/blog';
import { projects } from './data/projects';

const ProjectDetail = lazy(() => import('./components/ProjectDetail'));

const tabs = [
  { key: 'about', label: 'Home', href: '/' },
  { key: 'experience', label: 'Experience', href: '/experience/' },
  { key: 'leadership', label: 'Leadership & Community', href: '/leadership-community/' },
  { key: 'projects', label: 'Projects', href: '/projects/' },
  { key: 'education', label: 'Education', href: '/education/' },
  { key: 'achievements', label: 'Awards & Hackathons', href: '/achievements/' },
  { key: 'blog', label: 'Blog', href: '/blog/' },
];

const validTabKeys = new Set(tabs.map((tab) => tab.key));

const tabPathByKey = {
  about: '/',
  experience: '/experience/',
  leadership: '/leadership-community/',
  projects: '/projects/',
  education: '/education/',
  achievements: '/achievements/',
  blog: '/blog/',
};

const tabKeyByPath = Object.fromEntries(
  Object.entries(tabPathByKey).map(([key, path]) => [path, key])
);

const projectByKey = Object.fromEntries(projects.map((project) => [project.key, project]));
const projectPathByKey = Object.fromEntries(
  projects.map((project) => [project.key, project.routePath || `/projects/${encodeURIComponent(project.key)}/`])
);
const projectKeyByPath = {
  ...Object.fromEntries(
    projects.flatMap((project) => [
      [normalizePathname(project.routePath || `/projects/${encodeURIComponent(project.key)}/`), project.key],
      [normalizePathname(`/projects/${encodeURIComponent(project.key)}/`), project.key],
    ])
  ),
  '/projects/AgentKit_SEO/': 'VitaeContext',
};

const blogPostPathBySlug = Object.fromEntries(
  blogPosts.map((post) => [post.slug, `/blog/${encodeURIComponent(post.slug)}/`])
);

const siteUrl = 'https://renatomignone.github.io';
const defaultRobots = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
const defaultSocialImage = `${siteUrl}/og-preview.png?v=5`;
const defaultSocialImageAlt = 'Renato Mignone security engineering portfolio preview';

const headByTab = {
  about: {
    title: 'Renato Mignone | Security Engineer',
    description:
      'Portfolio of Renato Mignone, a security engineer focused on secure agentic AI systems and currently working with the ETH Agentic Systems Lab.',
    canonical: 'https://renatomignone.github.io/',
    ogTitle: 'Renato Mignone - Security Engineer',
    ogDescription:
      'Security research and engineering for secure agentic AI systems, with current work at the ETH Agentic Systems Lab and previous research at Huawei Research.',
    ogUrl: 'https://renatomignone.github.io/',
    twitterTitle: 'Renato Mignone - Security Engineer',
    twitterDescription:
      'Security research and engineering for secure agentic AI systems, with current work at the ETH Agentic Systems Lab and previous research at Huawei Research.',
  },
  experience: {
    title: 'Experience | Renato Mignone',
    description:
      'Current agentic AI systems research with the ETH Agentic Systems Lab, following privacy-preserving authorization research at Huawei and earlier software-security research.',
    canonical: 'https://renatomignone.github.io/experience/',
    ogTitle: 'Experience | Renato Mignone',
    ogDescription:
      'Research experience spanning agentic AI systems at ETH, privacy-preserving authorization at Huawei Research, and software behavior analysis.',
    ogUrl: 'https://renatomignone.github.io/experience/',
    twitterTitle: 'Experience | Renato Mignone',
    twitterDescription:
      'Research experience spanning agentic AI systems at ETH, privacy-preserving authorization at Huawei Research, and software behavior analysis.',
  },
  leadership: {
    title: 'Leadership & Community | Renato Mignone',
    description:
      'Technical initiatives and community work with the OWASP GenAI Security Project and IEEE-Eta Kappa Nu.',
    canonical: 'https://renatomignone.github.io/leadership-community/',
    ogTitle: 'Leadership & Community | Renato Mignone',
    ogDescription:
      'Leadership, technical initiatives, and research-community involvement across agentic AI systems, AI security, and engineering communities.',
    ogUrl: 'https://renatomignone.github.io/leadership-community/',
    twitterTitle: 'Leadership & Community | Renato Mignone',
    twitterDescription:
      'Leadership, technical initiatives, and research-community involvement across agentic AI systems, AI security, and engineering communities.',
  },
  projects: {
    title: 'Projects | Renato Mignone',
    description:
      'Projects by Renato Mignone spanning From LLMs to Secure Agents, VitaeContext, AI agents, AI-driven threat detection, Linux eBPF verifier research, BSc malware-analysis thesis work, VPN labs, QEMU emulation, and secure web apps.',
    canonical: 'https://renatomignone.github.io/projects/',
    ogTitle: 'Projects | Renato Mignone',
    ogDescription:
      'Projects spanning From LLMs to Secure Agents, VitaeContext, AI agents, AI-driven threat detection, Linux eBPF verifier research, BSc malware-analysis thesis work, VPN labs, QEMU emulation, and secure web apps.',
    ogUrl: 'https://renatomignone.github.io/projects/',
    twitterTitle: 'Projects | Renato Mignone',
    twitterDescription:
      'Projects spanning From LLMs to Secure Agents, VitaeContext, AI agents, AI-driven threat detection, Linux eBPF verifier research, BSc malware-analysis thesis work, VPN labs, QEMU emulation, and secure web apps.',
  },
  education: {
    title: 'Education | Renato Mignone',
    description:
      'MSc Cybersecurity Engineering at Politecnico di Torino (GPA 29.48/30) with applied work in systems security, AI for cybersecurity, and privacy-preserving authorization. BSc research in software behavior analysis.',
    canonical: 'https://renatomignone.github.io/education/',
    ogTitle: 'Education | Renato Mignone',
    ogDescription:
      'MSc Cybersecurity Engineering at Politecnico di Torino (GPA 29.48/30) with applied work in systems security, AI for cybersecurity, and privacy-preserving authorization. BSc research in software behavior analysis.',
    ogUrl: 'https://renatomignone.github.io/education/',
    twitterTitle: 'Education | Renato Mignone',
    twitterDescription:
      'MSc Cybersecurity Engineering at Politecnico di Torino (GPA 29.48/30) with applied work in systems security, AI for cybersecurity, and privacy-preserving authorization. BSc research in software behavior analysis.',
  },
  achievements: {
    title: 'Achievements | Renato Mignone',
    description:
      'VitaeContext open-source release, Reply AI Agents Challenge 2026 top-3% finish, 1st Place IEEE-HKN International Hackathon 2025, IEEE-HKN membership, and technical certifications.',
    canonical: 'https://renatomignone.github.io/achievements/',
    ogTitle: 'Achievements | Renato Mignone',
    ogDescription:
      'VitaeContext open-source release, Reply AI Agents Challenge 2026 top-3% finish, 1st Place IEEE-HKN International Hackathon 2025, IEEE-HKN membership, and technical certifications.',
    ogUrl: 'https://renatomignone.github.io/achievements/',
    twitterTitle: 'Achievements | Renato Mignone',
    twitterDescription:
      'VitaeContext open-source release, Reply AI Agents Challenge 2026 top-3% finish, 1st Place IEEE-HKN International Hackathon 2025, IEEE-HKN membership, and technical certifications.',
  },
  blog: {
    title: 'Blog | Renato Mignone',
    description:
      'Notes on agentic AI, AI security, safety, autonomous systems, cybersecurity research, and technical experiments.',
    canonical: 'https://renatomignone.github.io/blog/',
    ogTitle: 'Blog | Renato Mignone',
    ogDescription:
      'Notes on agentic AI, AI security, safety, autonomous systems, cybersecurity research, and technical experiments.',
    ogUrl: 'https://renatomignone.github.io/blog/',
    twitterTitle: 'Blog | Renato Mignone',
    twitterDescription:
      'Notes on agentic AI, AI security, safety, autonomous systems, cybersecurity research, and technical experiments.',
  },
  notfound: {
    title: '404 | Page Not Found | Renato Mignone',
    description: 'The requested page could not be found on Renato Mignone\'s portfolio website.',
    robots: 'noindex, nofollow, noarchive, nosnippet',
    ogTitle: '404 | Page Not Found | Renato Mignone',
    ogDescription: 'The requested page could not be found on Renato Mignone\'s portfolio website.',
    twitterTitle: '404 | Page Not Found | Renato Mignone',
    twitterDescription: 'The requested page could not be found on Renato Mignone\'s portfolio website.',
  },
};

function normalizePathname(pathname) {
  if (!pathname || pathname === '/') {
    return '/';
  }

  const clean = pathname.replace(/\/+/g, '/').replace(/\/+$/, '');
  return `${clean}/`;
}

function getProjectKeyFromPath(pathname) {
  const normalizedPath = normalizePathname(pathname);

  return projectKeyByPath[normalizedPath] || null;
}

function getBlogPostSlugFromPath(pathname) {
  const normalizedPath = normalizePathname(pathname);
  const match = normalizedPath.match(/^\/blog\/([^/]+)\/$/);

  if (!match) {
    return null;
  }

  const slug = decodeURIComponent(match[1]);
  return blogPostBySlug[slug] ? slug : null;
}

function getNavigationStateFromLocation(pathname, search) {
  const normalizedPath = normalizePathname(pathname);
  const params = new URLSearchParams(search || '');
  const queryTab = params.get('tab');

  if (normalizedPath === '/' && queryTab && validTabKeys.has(queryTab)) {
    return { activeTab: queryTab, projectKey: null, blogPostSlug: null };
  }

  const projectKey = getProjectKeyFromPath(normalizedPath);
  const blogPostSlug = getBlogPostSlugFromPath(normalizedPath);

  if (projectKey) {
    return {
      activeTab: 'projects',
      projectKey,
      blogPostSlug: null,
    };
  }

  if (blogPostSlug) {
    return {
      activeTab: 'blog',
      projectKey: null,
      blogPostSlug,
    };
  }

  if (normalizedPath.startsWith('/projects/')) {
    if (normalizedPath === '/projects/') {
      return { activeTab: 'projects', projectKey: null, blogPostSlug: null };
    }
    return { activeTab: 'notfound', projectKey: null, blogPostSlug: null };
  }

  if (normalizedPath.startsWith('/blog/') && normalizedPath !== '/blog/') {
    return { activeTab: 'notfound', projectKey: null, blogPostSlug: null };
  }

  const pathTab = tabKeyByPath[normalizedPath];

  if (pathTab && validTabKeys.has(pathTab)) {
    return { activeTab: pathTab, projectKey: null, blogPostSlug: null };
  }

  if (normalizedPath === '/') {
    return { activeTab: 'about', projectKey: null, blogPostSlug: null };
  }

  return { activeTab: 'notfound', projectKey: null, blogPostSlug: null };
}

function stripMarkdown(value) {
  return (value || '')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1')
    .replace(/[*_`>#~]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function serializeJsonLd(schema) {
  return JSON.stringify(schema).replace(/</g, '\\u003c');
}

function getIdentityLinks() {
  return profile.links
    .filter((link) => link.icon === 'github' || link.icon === 'linkedin')
    .map((link) => link.href);
}

function getPersonSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${siteUrl}/#renato-mignone`,
    name: profile.name,
    url: `${siteUrl}/`,
    image: profile.avatarUrl || `${siteUrl}/og-preview.png`,
    jobTitle: 'Security Engineer',
    description: profile.currentRole,
    worksFor: {
      '@type': 'Organization',
      '@id': 'https://www.agenticsystemslab.org/#organization',
      name: 'ETH Agentic Systems Lab',
      url: 'https://www.agenticsystemslab.org/',
    },
    hasOccupation: [
      {
        '@type': 'Role',
        startDate: '2026-09',
        hasOccupation: {
          '@type': 'Occupation',
          name: 'Agentic AI systems research',
          description: 'Research and technical experimentation with the ETH Agentic Systems Lab.',
        },
      },
      {
        '@type': 'Role',
        startDate: '2026-02',
        endDate: '2026-08',
        hasOccupation: {
          '@type': 'Occupation',
          name: 'Security Research Intern',
          description:
            "Privacy-enhancing technologies and privacy-preserving authorization at Huawei Research's Data and Privacy Protection Lab.",
        },
      },
    ],
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: 'Politecnico di Torino',
      url: 'https://www.polito.it/',
    },
    knowsAbout: skillGroups.flatMap((group) => [group.title, ...group.items]),
    sameAs: getIdentityLinks(),
  };
}

function getWebsiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${siteUrl}/#website`,
    name: 'Renato Mignone Portfolio',
    url: `${siteUrl}/`,
    inLanguage: 'en',
    publisher: {
      '@id': `${siteUrl}/#renato-mignone`,
    },
  };
}

function getBreadcrumbSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

function getPageSchemas(activeTab, selectedProject, selectedBlogPost, pageHead, projectDetailDescription) {
  if (activeTab === 'notfound') {
    return [];
  }

  if (activeTab === 'about') {
    return [
      getPersonSchema(),
      getWebsiteSchema(),
      {
        '@context': 'https://schema.org',
        '@type': 'ProfilePage',
        '@id': `${siteUrl}/#profile-page`,
        name: pageHead.title,
        url: pageHead.canonical,
        description: pageHead.description,
        mainEntity: {
          '@id': `${siteUrl}/#renato-mignone`,
        },
      },
    ];
  }

  if (activeTab === 'projects' && selectedProject) {
    const projectUrl = pageHead.canonical;
    return [
      getBreadcrumbSchema([
        { name: 'About', url: `${siteUrl}/` },
        { name: 'Projects', url: `${siteUrl}/projects/` },
        { name: selectedProject.name, url: projectUrl },
      ]),
      {
        '@context': 'https://schema.org',
        '@type': 'SoftwareSourceCode',
        '@id': `${projectUrl}#software-source-code`,
        name: selectedProject.name,
        url: projectUrl,
        description: projectDetailDescription,
        codeRepository: selectedProject.github,
        image: selectedProject.previewImage || defaultSocialImage,
        keywords: selectedProject.tags.join(', '),
        author: {
          '@id': `${siteUrl}/#renato-mignone`,
        },
        isPartOf: {
          '@id': `${siteUrl}/#website`,
        },
      },
    ];
  }

  if (activeTab === 'blog' && selectedBlogPost) {
    const postUrl = pageHead.canonical;
    return [
      getBreadcrumbSchema([
        { name: 'Home', url: `${siteUrl}/` },
        { name: 'Blog', url: `${siteUrl}/blog/` },
        { name: selectedBlogPost.title, url: postUrl },
      ]),
      {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        '@id': `${postUrl}#blog-posting`,
        headline: selectedBlogPost.title,
        description: selectedBlogPost.description,
        datePublished: selectedBlogPost.date,
        url: postUrl,
        keywords: selectedBlogPost.tags.join(', '),
        author: {
          '@id': `${siteUrl}/#renato-mignone`,
        },
        isPartOf: {
          '@id': `${siteUrl}/#website`,
        },
      },
    ];
  }

  const sectionLabel = tabs.find((tab) => tab.key === activeTab)?.label || pageHead.title;
  const pageType = activeTab === 'projects' || activeTab === 'blog' ? 'CollectionPage' : 'WebPage';

  return [
    getBreadcrumbSchema([
      { name: 'About', url: `${siteUrl}/` },
      { name: sectionLabel, url: pageHead.canonical },
    ]),
    {
      '@context': 'https://schema.org',
      '@type': pageType,
      '@id': `${pageHead.canonical}#webpage`,
      name: pageHead.title,
      url: pageHead.canonical,
      description: pageHead.description,
      isPartOf: {
        '@id': `${siteUrl}/#website`,
      },
      about: {
        '@id': `${siteUrl}/#renato-mignone`,
      },
    },
  ];
}

export default function App() {
  const [activeTab, setActiveTab] = useState(() => {
    if (typeof window === 'undefined') {
      return 'about';
    }

    return getNavigationStateFromLocation(window.location.pathname, window.location.search).activeTab;
  });
  const [selectedProject, setSelectedProject] = useState(() => {
    if (typeof window === 'undefined') {
      return null;
    }

    const { projectKey } = getNavigationStateFromLocation(
      window.location.pathname,
      window.location.search
    );

    return projectKey ? projectByKey[projectKey] || null : null;
  });
  const [selectedBlogPost, setSelectedBlogPost] = useState(() => {
    if (typeof window === 'undefined') {
      return null;
    }

    const { blogPostSlug } = getNavigationStateFromLocation(
      window.location.pathname,
      window.location.search
    );

    return blogPostSlug ? blogPostBySlug[blogPostSlug] || null : null;
  });
  const [isProjectDetailReady, setIsProjectDetailReady] = useState(() => {
    if (typeof window === 'undefined') {
      return true;
    }

    const { activeTab: initialTab, projectKey } = getNavigationStateFromLocation(
      window.location.pathname,
      window.location.search
    );

    return !(initialTab === 'projects' && projectKey);
  });

  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window === 'undefined') return false;
    const stored = localStorage.getItem('theme');
    if (stored) return stored === 'dark';
    return false;
  });

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  useEffect(() => {
    function handlePopState() {
      const { activeTab: nextTab, projectKey, blogPostSlug } = getNavigationStateFromLocation(
        window.location.pathname,
        window.location.search
      );

      setActiveTab(nextTab);
      setSelectedProject(projectKey ? projectByKey[projectKey] || null : null);
      setSelectedBlogPost(blogPostSlug ? blogPostBySlug[blogPostSlug] || null : null);
    }

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (activeTab === 'projects' && selectedProject) {
      setIsProjectDetailReady(false);
      return;
    }

    setIsProjectDetailReady(true);
  }, [activeTab, selectedProject]);

  useEffect(() => {
    const rootElement = document.getElementById('root');
    if (!rootElement) {
      return;
    }

    const isReadyForPrerender = !(activeTab === 'projects' && selectedProject && !isProjectDetailReady);

    if (isReadyForPrerender) {
      rootElement.setAttribute('data-prerender-ready', 'true');
      return;
    }

    rootElement.removeAttribute('data-prerender-ready');
  }, [activeTab, selectedProject, isProjectDetailReady]);

  useEffect(() => {
    if (activeTab === 'notfound') {
      return;
    }

    const targetPath =
      activeTab === 'projects' && selectedProject
        ? projectPathByKey[selectedProject.key] || `/projects/${encodeURIComponent(selectedProject.key)}/`
        : activeTab === 'blog' && selectedBlogPost
          ? blogPostPathBySlug[selectedBlogPost.slug] || `/blog/${encodeURIComponent(selectedBlogPost.slug)}/`
          : tabPathByKey[activeTab] || '/';
    const normalizedPath = normalizePathname(window.location.pathname);

    if (normalizedPath !== targetPath || window.location.search) {
      window.history.replaceState({}, '', targetPath);
    }
  }, [activeTab, selectedProject, selectedBlogPost]);

  function handleTabChange(nextTab) {
    if (!validTabKeys.has(nextTab)) {
      return;
    }

    setActiveTab(nextTab);
    setSelectedProject(null);
    setSelectedBlogPost(null);
  }

  function handleProjectSelect(project) {
    setActiveTab('projects');
    setSelectedProject(project);
    setSelectedBlogPost(null);
  }

  function handleProjectBack() {
    setSelectedProject(null);
  }

  function handleBlogPostSelect(post) {
    setActiveTab('blog');
    setSelectedProject(null);
    setSelectedBlogPost(post);
  }

  function handleBlogPostBack() {
    setSelectedBlogPost(null);
  }

  const handleProjectDetailReady = useCallback(() => {
    setIsProjectDetailReady(true);
  }, []);

  const projectDetailCanonical = selectedProject
    ? `${siteUrl}${projectPathByKey[selectedProject.key] || `/projects/${encodeURIComponent(selectedProject.key)}/`}`
    : '';

  const projectDetailDescription = stripMarkdown(
    selectedProject?.summary || selectedProject?.preview || headByTab.projects.description
  );

  const blogPostCanonical = selectedBlogPost
    ? `${siteUrl}${blogPostPathBySlug[selectedBlogPost.slug] || `/blog/${encodeURIComponent(selectedBlogPost.slug)}/`}`
    : '';

  const pageHead =
    activeTab === 'projects' && selectedProject
      ? {
        title: `${selectedProject.name} | Renato Mignone`,
        description: projectDetailDescription,
        canonical: projectDetailCanonical,
        ogTitle: `${selectedProject.name} | Renato Mignone`,
        ogDescription: projectDetailDescription,
        ogUrl: projectDetailCanonical,
        ogType: 'article',
        ogImage: selectedProject.previewImage || defaultSocialImage,
        ogImageAlt: selectedProject.previewImageAlt || `${selectedProject.name} project preview`,
        ogImageWidth: selectedProject.previewImageWidth || 1200,
        ogImageHeight: selectedProject.previewImageHeight || 630,
        twitterTitle: `${selectedProject.name} | Renato Mignone`,
        twitterDescription: projectDetailDescription,
        twitterImage: selectedProject.previewImage || defaultSocialImage,
        twitterImageAlt: selectedProject.previewImageAlt || `${selectedProject.name} project preview`,
      }
      : activeTab === 'blog' && selectedBlogPost
        ? {
          title: `${selectedBlogPost.title} | Renato Mignone`,
          description: selectedBlogPost.description,
          canonical: blogPostCanonical,
          ogTitle: `${selectedBlogPost.title} | Renato Mignone`,
          ogDescription: selectedBlogPost.description,
          ogUrl: blogPostCanonical,
          ogType: 'article',
          twitterTitle: `${selectedBlogPost.title} | Renato Mignone`,
          twitterDescription: selectedBlogPost.description,
          publishedTime: selectedBlogPost.date,
          keywords: selectedBlogPost.tags.join(', '),
        }
        : headByTab[activeTab] || headByTab.about;
  const pageSchemas = getPageSchemas(
    activeTab,
    selectedProject,
    selectedBlogPost,
    pageHead,
    projectDetailDescription
  );

  return (
    <div className="relative min-h-screen bg-bgBase transition-colors duration-200">
      <Helmet>
        <title>{pageHead.title}</title>
        <meta name="description" content={pageHead.description} />
        <meta name="robots" content={pageHead.robots || defaultRobots} />
        <meta name="googlebot" content={pageHead.robots || defaultRobots} />
        {pageHead.canonical && <link rel="canonical" href={pageHead.canonical} />}
        <meta property="og:site_name" content="Renato Mignone Portfolio" />
        <meta property="og:locale" content="en_US" />
        <meta property="og:type" content={pageHead.ogType || 'website'} />
        {pageHead.ogTitle && <meta property="og:title" content={pageHead.ogTitle} />}
        {pageHead.ogDescription && <meta property="og:description" content={pageHead.ogDescription} />}
        {pageHead.ogUrl && <meta property="og:url" content={pageHead.ogUrl} />}
        {pageHead.publishedTime && <meta property="article:published_time" content={pageHead.publishedTime} />}
        {pageHead.keywords && <meta name="keywords" content={pageHead.keywords} />}
        <meta property="og:image" content={pageHead.ogImage || defaultSocialImage} />
        <meta property="og:image:width" content={String(pageHead.ogImageWidth || 1200)} />
        <meta property="og:image:height" content={String(pageHead.ogImageHeight || 630)} />
        <meta property="og:image:alt" content={pageHead.ogImageAlt || defaultSocialImageAlt} />
        <meta name="twitter:card" content={pageHead.twitterCard || 'summary_large_image'} />
        {pageHead.twitterTitle && <meta name="twitter:title" content={pageHead.twitterTitle} />}
        {pageHead.twitterDescription && <meta name="twitter:description" content={pageHead.twitterDescription} />}
        <meta name="twitter:image" content={pageHead.twitterImage || defaultSocialImage} />
        <meta name="twitter:image:alt" content={pageHead.twitterImageAlt || defaultSocialImageAlt} />
        {pageSchemas.map((schema, index) => (
          <script key={`json-ld-${activeTab}-${selectedProject?.key || selectedBlogPost?.slug || 'page'}-${index}`} type="application/ld+json">
            {serializeJsonLd(schema)}
          </script>
        ))}
      </Helmet>

      <div className="relative mx-auto max-w-[1280px] px-5 md:px-8">
        <Sidebar profile={profile} isDarkMode={isDarkMode} onToggleDarkMode={() => setIsDarkMode(prev => !prev)} />
        <main className="min-w-0">
            <Tabs tabs={tabs} activeTab={activeTab} onChange={handleTabChange} />
            <section className="animate-in fade-in duration-300">
              {activeTab === 'about' && (
                <About
                  bio={bio}
                  aboutOverview={aboutOverview}
                  aboutBanner={aboutBanner}
                  skillGroups={skillGroups}
                  profile={profile}
                  projects={projects}
                  onNavigate={handleTabChange}
                  onProjectSelect={handleProjectSelect}
                />
              )}
              {activeTab === 'blog' && !selectedBlogPost && (
                <Blog posts={blogPosts} onSelect={handleBlogPostSelect} />
              )}
              {activeTab === 'blog' && selectedBlogPost && (
                <BlogPost post={selectedBlogPost} onBack={handleBlogPostBack} />
              )}
              {activeTab === 'experience' && <Experience items={experience} />}
              {activeTab === 'leadership' && <LeadershipCommunity items={leadership} />}
              {activeTab === 'projects' && !selectedProject && (
                <ProjectList projects={projects} onSelect={handleProjectSelect} />
              )}
              {activeTab === 'projects' && selectedProject && (
                <Suspense fallback={<p className="text-sm text-textSecondary">Loading project details...</p>}>
                  <ProjectDetail
                    project={selectedProject}
                    onBack={handleProjectBack}
                    onReady={handleProjectDetailReady}
                  />
                </Suspense>
              )}
              {activeTab === 'education' && (
                <div className="section-space">
                  <Education items={education} />
                </div>
              )}
              {activeTab === 'achievements' && (
                <div className="section-space">
                  <Achievements achievements={achievements} />
                </div>
              )}
              {activeTab === 'notfound' && <NotFound />}
            </section>
        </main>
        <footer className="flex flex-col gap-3 border-t border-borderSubtle py-8 text-xs text-textTertiary sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Renato Mignone</p>
          <p className="font-mono">Build · secure · verify</p>
        </footer>
      </div>
    </div>
  );
}
