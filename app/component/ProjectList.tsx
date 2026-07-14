import {ChevronRight, CircleX, Clock, Cpu, Folder, HardDrive, Loader2} from "lucide-react";

export default function ProjectList({ projects, loading, hasMore, lastProjectRef, onNewProject, onOpenProject }) {
    return (
        <>
            <div className="mb-6 pb-2 border-b border-gray-300 flex justify-between items-end">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800 drop-shadow-sm mb-1">Bienvenido a SourceScan</h1>
                    <p className="text-sm text-gray-600 font-medium">Predicción de defectos de software</p>
                </div>
                <button onClick={onNewProject} className="aqua-button mb-1">Nuevo proyecto</button>
            </div>

            {/* Empty State Presentation */}
            {!loading && projects.length === 0 && (
                <div className="py-16 mt-4 flex flex-col items-center justify-center bg-white/40 border border-dashed border-gray-400 rounded-lg shadow-inner">
                    <HardDrive size={56} className="mb-4 text-gray-400" />
                    <p className="text-lg font-bold text-gray-700 mb-1">No hay proyectos</p>
                    <p className="text-sm text-gray-500 mb-6">Crea tu primer repositorio para comenzar a predecir proyectos</p>
                    <button onClick={onNewProject} className="aqua-button py-2 px-6 shadow-md text-sm">
                        {/*Añadir nuevo proyecto*/}
                    </button>
                </div>
            )}

            {/* Loaded Projects */}
            <div className="space-y-3">
                {projects.map((project, index) => {
                    const isLastElement = projects.length === index + 1;
                    return (
                        <div ref={isLastElement ? lastProjectRef : null} key={project.id} className="project-item rounded-lg p-4 flex flex-row items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="p-3 rounded-md bg-blue-50/50 border border-blue-100 shadow-inner">
                                    <Folder className="text-blue-500 fill-blue-100/50" size={28} strokeWidth={1.5} />
                                </div>
                                <div>
                                    <h2 className="text-base font-bold text-gray-800 mb-0.5">{project.name}</h2>
                                    {/*<div className="flex items-center gap-3 text-xs text-gray-500 font-medium">*/}
                                    {/*    <span className="flex items-center gap-1"><Clock size={12} /> {project.creation_date}</span>*/}
                                    {/*</div>*/}
                                </div>
                            </div>
                            <button className="aqua-button group" onClick={() => onOpenProject(project)}>
                                <ChevronRight size={14} className="ml-1 opacity-80 group-hover:opacity-100 group-hover:translate-x-0.5 transition-transform" />
                            </button>
                        </div>
                    );
                })}
            </div>

            {loading && (
                <div className="py-8 flex flex-col items-center justify-center text-gray-500">
                    <Loader2 className="animate-spin mb-2 text-blue-500" size={28} />
                    <span className="text-sm font-medium">Cargando...</span>
                </div>
            )}

            {!hasMore && projects.length > 0 && (
                <div className="py-8 text-center text-gray-500 text-sm font-medium">Ha llegado al final de la lista.</div>
            )}
        </>
    );
}