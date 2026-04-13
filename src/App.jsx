import { useEffect, useState } from 'react';
import Sidebar from './components/Sidebar';
import Tabs from './components/Tabs';
import About from './components/About';
import Blog from './components/Blog';
import Experience from './components/Experience';
import ProjectList from './components/ProjectList';
import ProjectDetail from './components/ProjectDetail';
import Education from './components/Education';
import Achievements from './components/Achievements';
import {
  profile,
  bio,
  aboutOverview,
  aboutBanner,
  skillGroups,
  experience,
  education,
  achievements,
  extracurriculars,
} from './data/content';
import { projects } from './data/projects';

const tabs = [
  { key: 'about', label: 'About', href: '/' },
  { key: 'experience', label: 'Experience', href: '/experience/' },
  { key: 'projects', label: 'Projects', href: '/projects/' },
  { key: 'education', label: 'Education', href: '/education/' },
  { key: 'achievements', label: 'Achievements', href: '/achievements/' },
  { key: 'blog', label: 'Blog', href: '/blog/' },
];

const validTabKeys = new Set(tabs.map((tab) => tab.key));

const tabPathByKey = {
  about: '/',
  experience: '/experience/',
  projects: '/projects/',
  education: '/education/',
  achievements: '/achievements/',
  blog: '/blog/',
};

const tabKeyByPath = Object.fromEntries(
  Object.entries(tabPathByKey).map(([key, path]) => [path, key])
);

const seoByTab = {
  about: {
    title: 'Renato Mignone | Security Researcher - About',
    description:
      'About Renato Mignone, security researcher focused on applied cryptography, systems security, and AI-driven threat detection.',
  },
  experience: {
    title: 'Renato Mignone | Experience',
    description:
      'Professional experience across post-quantum cryptography research, IEEE-HKN leadership, and cybersecurity engineering projects.',
  },
  projects: {
    title: 'Renato Mignone | Projects',
    description:
      'Cybersecurity and AI research projects including eBPF vulnerability work, threat detection, digital forensics, and secure systems.',
  },
  education: {
    title: 'Renato Mignone | Education',
    description:
      'Academic background in Cybersecurity Engineering with coursework and thesis work in kernel security, AI security, and cryptography.',
  },
  achievements: {
    title: 'Renato Mignone | Achievements',
    description:
      'Awards, competitions, and certifications including IEEE-HKN Hackathon achievements and cybersecurity challenge results.',
  },
  blog: {
    title: 'Renato Mignone | Blog',
    description:
      'Blog and future technical write-ups from Renato Mignone on cybersecurity research, systems hardening, and AI security.',
  },
};

function normalizePathname(pathname) {
  if (!pathname || pathname === '/') {
    return '/';
  }

  const clean = pathname.replace(/\/+/g, '/').replace(/\/+$/, '');
  return `${clean}/`;
}

function getTabFromLocation(pathname, search) {
  const params = new URLSearchParams(search || '');
  const queryTab = params.get('tab');

  if (queryTab && validTabKeys.has(queryTab)) {
    return queryTab;
  }

  const normalizedPath = normalizePathname(pathname);
  const pathTab = tabKeyByPath[normalizedPath];

  if (pathTab && validTabKeys.has(pathTab)) {
    return pathTab;
  }

  return 'about';
}

function updateMeta(selector, content) {
  const element = document.querySelector(selector);
  if (element) {
    element.setAttribute('content', content);
  }
}

export default function App() {
  const [activeTab, setActiveTab] = useState(() =>
    typeof window === 'undefined'
      ? 'about'
      : getTabFromLocation(window.location.pathname, window.location.search)
  );
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    function handlePopState() {
      setActiveTab(getTabFromLocation(window.location.pathname, window.location.search));
      setSelectedProject(null);
    }

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const targetPath = tabPathByKey[activeTab] || '/';
    const normalizedPath = normalizePathname(window.location.pathname);

    if (normalizedPath !== targetPath || window.location.search) {
      window.history.replaceState({}, '', targetPath);
    }

    const seo = seoByTab[activeTab] || seoByTab.about;
    const pageUrl = `https://renatomignone.github.io${targetPath}`;

    document.title = seo.title;
    updateMeta('meta[name="description"]', seo.description);
    updateMeta('meta[property="og:title"]', seo.title);
    updateMeta('meta[property="og:description"]', seo.description);
    updateMeta('meta[property="og:url"]', pageUrl);
    updateMeta('meta[name="twitter:title"]', seo.title);
    updateMeta('meta[name="twitter:description"]', seo.description);

    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.setAttribute('href', pageUrl);
    }
  }, [activeTab]);

  function handleTabChange(nextTab) {
    if (!validTabKeys.has(nextTab)) {
      return;
    }

    setActiveTab(nextTab);
    setSelectedProject(null);
  }

  return (
    <div className="relative min-h-screen bg-bgBase">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-16 -top-20 h-72 w-72 rounded-full bg-[#bad7ff] opacity-70 blur-3xl" />
        <div className="absolute right-[-60px] top-[140px] h-80 w-80 rounded-full bg-[#c5f0df] opacity-60 blur-3xl" />
        <div className="absolute bottom-[-80px] left-[20%] h-72 w-72 rounded-full bg-[#ffe2bf] opacity-70 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-[1120px] px-4 py-4 md:px-6 md:py-6 lg:py-8">
        <div className="lg:grid lg:grid-cols-[240px_1fr] lg:gap-10">
          <Sidebar profile={profile} />

          <main className="min-w-0">
            <Tabs tabs={tabs} activeTab={activeTab} onChange={handleTabChange} />

            <section className="mt-6 max-w-[720px]">
              {activeTab === 'about' && (
                <About
                  bio={bio}
                  aboutOverview={aboutOverview}
                  aboutBanner={aboutBanner}
                  skillGroups={skillGroups}
                />
              )}
              {activeTab === 'blog' && <Blog />}
              {activeTab === 'experience' && <Experience items={experience} />}
              {activeTab === 'projects' && !selectedProject && (
                <ProjectList projects={projects} onSelect={setSelectedProject} />
              )}
              {activeTab === 'projects' && selectedProject && (
                <ProjectDetail
                  project={selectedProject}
                  onBack={() => setSelectedProject(null)}
                />
              )}
              {activeTab === 'education' && <Education items={education} />}
              {activeTab === 'achievements' && (
                <Achievements
                  achievements={achievements}
                  extracurriculars={extracurriculars}
                />
              )}
            </section>
          </main>
        </div>
      </div>
    </div>
  );
}
