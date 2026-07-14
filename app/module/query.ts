export const fetchProjects = async (pageNumber, limit = 15) => {
    try {
        const skip = (pageNumber - 1) * limit;
        const response = await fetch(`/api/project?skip=${skip}&len=${limit}`);

        if (!response.ok) throw new Error('Error al obtener proyectos');

        const data = await response.json();

        const formattedProjects = (data.projects || []).map(p => ({
            id: p._id,
            name: p.name,
            // type: 'Defect Prediction Model',
            // date: new Date().toLocaleDateString(),
            // modules: 0
        }));

        return {
            data: formattedProjects,
            hasMore: formattedProjects.length === limit
        };
    } catch (error) {
        console.error("API de proyectos: ", error);
        return { error: error.message };
    }
};

export const fetchModules = async (projectId) => {
    try {
        const response = await fetch(`/api/module?projectId=${projectId}`);
        if (!response.ok) {
            const errorData = await response.json().catch(() => null);
            throw new Error(errorData?.error || `Error HTTP ${response.status}`);
        }

        const data = await response.json();

        return {
            modules: (data.modules || [])/*.map(mod => ({
            _id: mod._id,
            projectId: mod.projectId,
            class_name: mod.class_name || mod.className,
            wmc: mod.wmc,
            dit: mod.dit,
            noc: mod.noc,
            cbo: mod.cbo,
            rfc: mod.rfc,
            lcom: mod.lcom,
            lcom3: mod.lcom3,
            loc: mod.loc,
            avg_cc: mod.avg_cc || mod.avgCc,
            _mockDefect: false
        }))*/
    };
    } catch (error) {
        console.error("API de módulos:", error);
        return { error: error.message };
    }
};

export const fetchModulePredictions = async (projectId, estimatorId) => {
    try {
        const response = await fetch(`/api/module_prediction?projectId=${projectId}&estimatorId=${estimatorId}`);
        if (!response.ok) {
            const errorData = await response.json().catch(() => null);
            throw new Error(errorData?.error || `Error HTTP ${response.status}`);
        }
        const data = await response.json();
        return { predictions: data.predictions || [] }; // Array of { moduleId, estimatorId, bug }
    } catch (error) {
        console.error("API de predicciones:", error);
        return { error: error.message };
    }
};

export const fetchEstimators = async () => {
    try {
        const response = await fetch('/api/estimator');
        if (!response.ok) throw new Error('Error al obtener estimadores');
        const data = await response.json();
        return data.estimators.map(e => ({ id: e._id, name: e.name }));
    } catch (error) {
        console.error("API de estimadores:", error);
        return [];
    }
};