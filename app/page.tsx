'use client'
import {useCallback, useEffect, useRef, useState} from "react";
import CreateProjectForm from "@/app/component/CreateProjectForm";
import ProjectList from "@/app/component/ProjectList";
import ProjectDetails from "@/app/component/ProjectDetails";
import {fetchProjects} from "@/app/module/query";

export default function App() {
  const [projects, setProjects] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [currentView, setCurrentView] = useState('list'); // 'list', 'new', 'project'
  const [selectedProject, setSelectedProject] = useState(null);

  const observer = useRef();

  useEffect(() => {
    let isMounted = true;
    const loadData = async () => {
      setLoading(true);
      const response = await fetchProjects(page);
      if (isMounted) {
        setProjects(prev => {
          const newItems = response.data.filter(newItem => !prev.some(p => p.id === newItem.id));
          return [...prev, ...newItems];
        });
        setHasMore(response.hasMore);
        setLoading(false);
      }
    };
    loadData();
    return () => { isMounted = false; };
  }, [page]);

  const lastProjectElementRef = useCallback(node => {
    if (loading) return;
    if (observer.current) observer.current.disconnect();
    observer.current = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && hasMore) setPage(prevPage => prevPage + 1);
    });
    if (node) observer.current.observe(node);
  }, [loading, hasMore]);

  const handleOpenProject = (project) => {
    setSelectedProject(project);
    setCurrentView('project');
  };

  const renderView = () => {
    switch (currentView) {
      case 'new':
        return <CreateProjectForm onCancel={() => setCurrentView('list')} onSubmit={() => setCurrentView('list')} />;
      case 'project':
        return <ProjectDetails project={selectedProject} onBack={() => setCurrentView('list')} />;
      case 'list':
      default:
        return (
            <ProjectList
                projects={projects} loading={loading} hasMore={hasMore}
                lastProjectRef={lastProjectElementRef}
                onNewProject={() => setCurrentView('new')} onOpenProject={handleOpenProject}
            />
        );
    }
  };

  return (
      <>
        {/*<style>{aquaStyles}</style>*/}
        <div
            className="pt-[22px] h-screen w-full flex flex-col"
            style={{ backgroundColor: '#f2f2f2', backgroundImage: 'repeating-linear-gradient(to bottom, transparent, transparent 1px, #e8e8e8 1px, #e8e8e8 2px)' }}
        >
          <div className="flex-1 overflow-y-auto overflow-x-hidden aqua-scrollbar w-full">
            <div className="p-6 md:py-12 max-w-4xl mx-auto">
              {renderView()}
            </div>
          </div>
        </div>
      </>
  );
}