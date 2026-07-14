import mongoose from "mongoose";

export interface Project extends mongoose.Document {
    name: string;
}

const ProjectSchema = new mongoose.Schema<Project>({name: String})

export default mongoose.models.Project || mongoose.model<Project>("Project", ProjectSchema);