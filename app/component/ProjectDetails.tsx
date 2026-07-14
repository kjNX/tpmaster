import {useEffect, useState} from "react";
import {Folder, Loader2} from "lucide-react";
import HelpModal from "@/app/component/HelpModal";
import {fetchEstimators, fetchModulePredictions, fetchModules} from "@/app/module/query";
import {runPrediction} from "@/app/module/action";
import Alert from "@/app/Alert";
import {Module} from "@/models/Module";

export default function ProjectDetails({ project, onBack }) {
    const [modules, setModules] = useState([]);
    const [loadingModules, setLoadingModules] = useState(true);

    const [estimators, setEstimators] = useState([]);
    const [loadingEstimators, setLoadingEstimators] = useState(true);
    const [selectedEstimator, setSelectedEstimator] = useState('');

    const [isPredicting, setIsPredicting] = useState(false);
    const [modulePredictions, setModulePredictions] = useState({});
    const [loadingPredictionsData, setLoadingPredictionsData] = useState(false);

    const [showHelpModal, setShowHelpModal] = useState(false);
    const [alertError, setAlertError] = useState('');

    useEffect(() => {
        let isMounted = true;
        const loadData = async () => {
            const [modData, predData] = await Promise.all([
                fetchModules(project.id),
                fetchEstimators()
            ]);
            if (isMounted) {
                if(modData.error || predData.error) {
                    setAlertError(modData.error || predData.error);
                    setModules([]);
                    setEstimators([]);
                } else {
                    setModules(modData.modules);
                    setEstimators(predData);
                }
                setLoadingModules(false);
                setLoadingEstimators(false);
                // console.log(modData.modules)
            }
        };
        loadData();
        return () => { isMounted = false; };
    }, [project.id]);

    useEffect(() => {
        let isMounted = true;
        const loadPredictions = async () => {
            if (!selectedEstimator || modules.length === 0) {
                if (isMounted) setModulePredictions({});
                return;
            }

            setLoadingPredictionsData(true);
            const moduleIds = modules.map(m => m._id);

            const preds = await fetchModulePredictions(project.id, selectedEstimator);

            if (isMounted) {
                if(preds.error) {
                    setAlertError(preds.error);
                }
                const predMap = {};
                const predsList = preds.predictions
                if(!predsList || predsList.length != modules.length)
                    modules.forEach(m => { predMap[m._id] = undefined; });
                else predsList.forEach(p => { predMap[p.moduleId] = p.bug; });

                setModulePredictions(predMap);
                setLoadingPredictionsData(false);
            }
        };

        loadPredictions();
        return () => { isMounted = false; };
    }, [selectedEstimator, project.id, modules]);

    const handleRunPrediction = async () => {
        if (!selectedEstimator) {
            setAlertError("Please select an estimator before running the prediction sequence.");
            return;
        }

        setIsPredicting(true);

        const result = await runPrediction(project.id, selectedEstimator);
        if (!result.success) {
           setIsPredicting(false);
           setAlertError("API de predicción: " + result.error);
           return;
        }
        console.log("Predicted!")

        // Now query the Next.js API to fetch the freshly created ModulePredictions
        const freshPredictions = await fetchModulePredictions(project.id, selectedEstimator);

        const freshMap = {};
        freshPredictions.predictions.forEach(p => { freshMap[p.moduleId] = p.bug; });
        setModulePredictions(freshMap);
        setIsPredicting(false);
    };

    return (
        <>
            <div className="mb-6 pb-2 border-b border-gray-300 flex justify-between items-end">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800 drop-shadow-sm mb-1 flex items-center gap-2">
                        <Folder className="text-blue-500 fill-blue-100" size={24} /> {project.name}
                    </h1>
                </div>
                <div className="flex gap-2 mb-1 items-center">
                    {loadingEstimators ? (
                        <span className="text-xs text-gray-500 mr-2 flex items-center"><Loader2 size={12} className="animate-spin mr-1"/> Loading Models...</span>
                    ) : (
                        <select
                            className="aqua-input !py-1 !text-xs !w-48 mr-2 disabled:bg-gray-100 disabled:text-gray-400"
                            value={selectedEstimator}
                            onChange={(e) => setSelectedEstimator(e.target.value)}
                            disabled={estimators.length === 0 || isPredicting}
                        >
                            {estimators.length === 0 ? <option value="">No se ha encontrado modelos</option> : (
                                <>
                                    <option value="">Elige un modelo...</option>
                                    {estimators.map(e => <option key={e.id} value={e.id}>{e.name}</option>)}
                                </>
                            )}
                        </select>
                    )}

                    <button onClick={handleRunPrediction} disabled={isPredicting || loadingEstimators} className="aqua-button">
                        {isPredicting ? <span className="flex items-center"><Loader2 size={12} className="animate-spin mr-1"/> Ejecutando...</span> : "Predecir"}
                    </button>

                    {/*<button onClick={() => setShowHelpModal(true)} disabled={isPredicting} className="aqua-button bg-gray-100 border-gray-400">Ayuda</button>*/}
                    <button onClick={onBack} disabled={isPredicting} className="aqua-button ml-2">Regresar</button>
                </div>
            </div>

            <div className="bg-white border border-gray-300 rounded shadow-sm overflow-hidden min-h-[300px] relative">
                {loadingModules ? (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/80 z-10">
                        <Loader2 className="animate-spin mb-3 text-blue-500" size={32} />
                        <span className="text-sm font-medium text-gray-600">Fetching structural metrics from MongoDB...</span>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="aqua-table">
                            <thead>
                            <tr>
                                <th>Class Name</th>
                                <th title="Weighted Methods per Class">WMC</th><th title="Depth of Inheritance Tree">DIT</th>
                                <th title="Number of Children">NOC</th><th title="Coupling Between Objects">CBO</th>
                                <th title="Response for a Class">RFC</th><th title="Lack of Cohesion of Methods">LCOM</th>
                                <th title="Lack of Cohesion of Methods 3">LCOM3</th><th title="Lines of Code">LOC</th>
                                <th title="Average Cyclomatic Complexity">AVG_CC</th>
                                <th title="Max Cyclomatic Complexity">MAX_CC</th>
                                <th title="Efferent Couplings">CE</th>
                                <th title="Afferent Couplings">CA</th>
                                <th title="Number of Public Methods">NPM</th>
                                <th title="Data Access Metric">DAM</th>
                                <th title="Measure of Aggregation">MOA</th>
                                <th title="Measure of Functional Abstraction">MFA</th>
                                <th title="Inheritance Coupling">IC</th>
                                <th title="Coupling Between Methods">CBM</th>
                                <th title="Average Method Complexity">AMC</th>
                                <th className="text-center">Bug</th>
                            </tr>
                            </thead>
                            <tbody>
                            {modules.map((mod) => (
                                <tr key={mod._id}>
                                    <td className="font-mono text-xs font-semibold text-blue-800 truncate max-w-[200px]" title={mod.class_name}>{mod.class_name}</td>
                                    <td>{mod.wmc}</td><td>{mod.dit}</td><td>{mod.noc}</td><td>{mod.cbo}</td><td>{mod.rfc}</td>
                                    <td>{mod.lcom}</td><td>{mod.lcom3}</td><td>{mod.loc}</td><td>{mod.avg_cc}</td>
                                    <td>{mod.max_cc}</td><td>{mod.ce}</td><td>{mod.ca}</td><td>{mod.npm}</td>
                                    <td>{mod.dam}</td><td>{mod.moa}</td><td>{mod.mfa}</td>
                                    <td>{mod.ic}</td><td>{mod.cbm}</td><td>{mod.amc}</td>
                                    <td className="text-center font-bold">
                                        {loadingPredictionsData ? (
                                            <Loader2 size={14} className="animate-spin inline-block text-gray-400" />
                                        ) : modulePredictions[mod._id] !== undefined ? (
                                            modulePredictions[mod._id] ? <span className="text-red-500" title="Defective">1</span> : <span className="text-green-500" title="Clean">0</span>
                                        ) : (
                                            <span className="text-gray-400">?</span>
                                        )}
                                    </td>
                                </tr>
                            ))}
                            {modules.length === 0 && <tr><td colSpan={22} className="text-center py-6 text-gray-500 italic">No modules found for this project.</td></tr>}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {showHelpModal && <HelpModal onClose={() => setShowHelpModal(false)} />}
            {alertError && <Alert message={alertError} onClose={() => { setAlertError(''); }}/>}
        </>
    );
};