// import dbConnect from "@/lib/mongodb";
// import {Types} from "mongoose";
// import ModulePrediction from "@/models/ModulePrediction";
//
// export async function GET(request: Request) {
//     await dbConnect();
//
//     const { searchParams } = new URL(request.url);
//
//     const predictionIdParams = searchParams.get("predictionId");
//     if(!predictionIdParams) return Response.json({
//         status: "ERR", error: "Prediction ID is required."
//     })
//     else if(!Types.ObjectId.isValid(predictionIdParams)) return Response.json({
//         status: "ERR", error: "Invalid prediction ID."
//     })
//     const predictionId = new Types.ObjectId(predictionIdParams);
//     const modules = await ModulePrediction.find(predictionId);
//     if(modules.length === 0) return Response.json({
//         status: "ERR", error: "Prediction does not exist."
//     })
//     return Response.json({modules})
// }

import dbConnect from "@/lib/mongodb";
import { Types } from "mongoose";
import ModulePrediction from "@/models/ModulePrediction";
import Module from "@/models/Module";

export async function GET(request: Request) {
    await dbConnect();

    const { searchParams } = new URL(request.url);

    const projectIdParams = searchParams.get("projectId");
    const estimatorIdParams = searchParams.get("estimatorId");

    if(!projectIdParams || !estimatorIdParams) {
        return Response.json({
            error: "Both Project ID and Estimator ID are required."
        }, { status: 400 });
    }

    if(!Types.ObjectId.isValid(projectIdParams)) {
        return Response.json({
            error: "Invalid project ID."
        }, { status: 400 });
    }

    const projectId = new Types.ObjectId(projectIdParams);

    const projectModules = await Module.find({ projectId: projectId }).select('_id');
    const moduleIds = projectModules.map(mod => mod._id);
    // console.log(moduleIds);

    const predictions = await ModulePrediction.find({
        moduleId: { $in: moduleIds },
        estimatorId: new Types.ObjectId(estimatorIdParams)
    });

    return Response.json({ predictions });
}