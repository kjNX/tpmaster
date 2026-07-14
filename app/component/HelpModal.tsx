export default function HelpModal({ onClose }) {
    return (
        <div className="aqua-modal-backdrop" onClick={onClose}>
            <div className="aqua-modal" onClick={e => e.stopPropagation()}>
                <div className="aqua-modal-header">Ayuda de métricas</div>
                <div className="p-5 text-sm text-gray-800 overflow-y-auto max-h-[60vh] aqua-scrollbar">
                    <h3 className="font-bold text-base mb-3 border-b pb-1">Información de métricas estructurales OOP</h3>
                    <ul className="space-y-3">
                        <li><strong>WMC</strong> (Métodos ponderados por clase): La suma de complejidades ciclomáticas de todos los métodos de la clase.</li>
                        <li><strong>DIT</strong> (Profundidad del árbol de herencia): Distancia desde la clase base hasta la clase actual en el árbol de herencia. 1 indica que es una clase base.</li>
                        <li><strong>NOC</strong> (Número de hijos): Cantidad de clases inmediatamente derivadas de esta clase.</li>
                        <li><strong>CBO</strong> (Acoplamiento entre objetos): The number of classes to which a class is coupled.</li>
                        <li><strong>RFC</strong> (Respuesta para una clase): The set of all methods that can be invoked in response to a message.</li>
                        <li><strong>LCOM</strong> (Falta de cohesión de métodos): Cantidad de métodos que no utilicen los mismos miembros.</li>
                        <li><strong>LCOM3</strong> (Falta de cohesión de métodos v3): Based on disjoint sets of methods accessing instance variables.</li>
                        <li><strong>LOC</strong> (Líneas de código): Cantidad de líneas de código significativas de la clase. Esto descarta comentarios.</li>
                        <li><strong>AVG_CC</strong> (Complejidad ciclomática promedio): Cantidad de caminos independientes promedio de todos los métodos.</li>
                    </ul>
                </div>
                <div className="p-4 bg-gray-200 border-t border-gray-300 flex justify-end">
                    <button onClick={onClose} className="aqua-button">Close</button>
                </div>
            </div>
        </div>
    );
}