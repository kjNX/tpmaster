import {AlertCircle} from "lucide-react";

export default function Alert({ message, onClose }) {
    return (
        <div className="aqua-modal-backdrop" style={{ zIndex: 300 }}>
            <div className="aqua-alert">
                <div className="aqua-modal-header border-b border-gray-400">Alert</div>
                <div className="p-6 flex flex-col items-center text-center">
                    <AlertCircle size={36} className="text-red-500 mb-4" />
                    <p className="text-sm text-gray-800 font-medium mb-6">{message}</p>
                    <button onClick={onClose} className="aqua-button px-8">OK</button>
                </div>
            </div>
        </div>
    );
}