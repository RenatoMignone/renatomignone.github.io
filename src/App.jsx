import { useState } from 'react';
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
  { key: 'about', label: 'About' },
  { key: 'experience', label: 'Experience' },
  { key: 'projects', label: 'Projects' },
  { key: 'education', label: 'Education' },
  { key: 'achievements', label: 'Achievements' },
  { key: 'blog', label: 'Blog' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState('about');
  const [selectedProject, setSelectedProject] = useState(null);

  function handleTabChange(nextTab) {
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
