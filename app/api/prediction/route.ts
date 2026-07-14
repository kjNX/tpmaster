import dbConnect from "@/lib/mongodb";
import {Types} from "mongoose";
import Prediction from "@/models/Prediction";

export async function GET(request: Request) {
    await dbConnect();

    const { searchParams } = new URL(request.url);

    const projectIdParams = searchParams.get("projectId");
    if(!projectIdParams) return Response.json({
        error: "Project ID is required."
    }, { status: 400 })
    else if(!Types.ObjectId.isValid(projectIdParams)) return Response.json({
        error: "Invalid project ID."
    }, { status: 400 })
    const projectId = new Types.ObjectId(projectIdParams);
    const prediction = await Prediction.find({projectId});
    if(prediction.length === 0) return Response.json({
        error: "Project does not exist."
    }, { status: 404 })
    return Response.json({prediction})
}