import mongoose, {Types} from "mongoose";

export interface ModulePrediction extends mongoose.Document {
    moduleId: Types.ObjectId;
    estimatorId: Types.ObjectId;
    bug: boolean;
}

const ModulePredictionSchema = new mongoose.Schema<ModulePrediction>({
    moduleId: Types.ObjectId,
    estimatorId: Types.ObjectId,
    bug: Boolean,
}, {collection: 'module_predictions'})

export default mongoose.models.ModulePrediction || mongoose.model<ModulePrediction>("ModulePrediction", ModulePredictionSchema);