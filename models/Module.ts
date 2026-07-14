import mongoose, {Types} from "mongoose";

export interface Module extends mongoose.Document {
    projectId: Types.ObjectId;
    className: string;
    wmc: number;
    dit: number;
    noc: number;
    cbo: number;
    rfc: number;
    lcom: number;
    lcom3: number;
    loc: number;
    avgCc: number;
    maxCc: number;
    ce: number;
    ca: number;
    npm: number;
    dam: number;
    moa: number;
    mfa: number;
    // cam: number;
    ic: number;
    cbm: number;
    amc: number;
}

const ModuleSchema = new mongoose.Schema<Module>({
    projectId: Types.ObjectId,
    className: {
        type: String,
        alias: 'class_name'
    },
    wmc: Number,
    dit: Number,
    noc: Number,
    cbo: Number,
    rfc: Number,
    lcom: Number,
    lcom3: Number,
    loc: Number,
    avgCc: {
        type: Number,
        alias: 'avg_cc'
    },
    maxCc: {
        type: Number,
        alias: 'max_cc'
    },
    ce: Number,
    ca: Number,
    npm: Number,
    dam: Number,
    moa: Number,
    mfa: Number,
    // cam: Number,
    ic: Number,
    cbm: Number,
    amc: Number,
})

export default mongoose.models.Module || mongoose.model<Module>("Module", ModuleSchema);