import mongoose, {Types} from "mongoose";

export interface Prediction extends mongoose.Document {
    projectId: Types.ObjectId;
    estimator: string;
}

const PredictionSchema = new mongoose.Schema<Prediction>({
    projectId: Types.ObjectId,
    estimator: String,
})

export default mongoose.models.Project || mongoose.model<Prediction>("Prediction", PredictionSchema);