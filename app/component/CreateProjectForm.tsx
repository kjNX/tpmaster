import React, {useState} from "react";
import {Loader2, Upload} from "lucide-react";
import {uploadProject} from "@/app/module/action";
import Alert from "@/app/Alert";

export default function CreateProjectForm({ onCancel, onSubmit }) {
    const [projectName, setProjectName] = useState('');
    const [projectFile, setProjectFile] = useState(null);
    const [isUploading, setIsUploading] = useState(false);
    const [alertError, setAlertError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!projectName || !projectFile) return;

        setIsUploading(true);
        const result = await uploadProject(projectName, projectFile);
        setIsUploading(false);
        if (result.success) onSubmit();
        else setAlertError("Upload Error: " + result.error);
    };

    return (
        <>
            <div className="mb-6 pb-2 border-b border-gray-300 flex justify-between items-end">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800 drop-shadow-sm mb-1">Nuevo proyecto</h1>
                    {/*<p className="text-sm text-gray-600 font-medium">Upload a zipped codebase for defect prediction analysis.</p>*/}
                </div>
                {/*<button onClick={onCancel} className="aqua-button mb-1">Go Back</button>*/}
            </div>

            <form className="max-w-lg mx-auto mt-10 bg-white/60 p-6 rounded-lg border border-gray-300 shadow-sm" onSubmit={handleSubmit}>
                <div className="mb-5">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Nombre del proyecto</label>
                    <input
                        type="text" required value={projectName} onChange={e => setProjectName(e.target.value)}
                        className="aqua-input"
                        // placeholder="e.g., Apache Camel v1.6"
                    />
                </div>
                <div className="mb-8">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Archivo del proyecto (.zip)</label>
                    <input
                        type="file" accept=".zip" required onChange={e => setProjectFile(e.target.files[0])}
                        className="aqua-input bg-gray-50 text-sm file:mr-4 file:py-1 file:px-3 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 cursor-pointer"
                    />
                    <p className="text-xs text-gray-500 mt-2">Solo se aceptan archivos zip. Se analizará todos los archivos .java</p>
                </div>
                <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
                    <button type="button" onClick={onCancel} className="px-4 py-1.5 text-sm font-medium text-gray-600 hover:text-gray-800">Cancelar</button>
                    <button type="submit" disabled={isUploading} className="aqua-button">
                        {isUploading ? (
                            <span className="flex items-center"><Loader2 size={14} className="animate-spin mr-2" />Cargando...</span>
                        ) : (
                            <span className="flex items-center"><Upload size={14} className="mr-2"/>Crear proyecto</span>
                        )}
                    </button>
                </div>
            </form>
            {alertError && <Alert message={alertError} onClose={() => setAlertError('')}/>}
        </>
    );
};