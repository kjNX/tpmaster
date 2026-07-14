import mongoose from "mongoose";

export interface Estimator extends mongoose.Document {
    name: string;
}

const EstimatorSchema = new mongoose.Schema<Estimator>({
    name: { type: String, required: true },
});

export default mongoose.models.Estimator || mongoose.model<Estimator>("Estimator", EstimatorSchema);