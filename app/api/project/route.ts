import dbConnect from "@/lib/mongodb";
import Project from "@/models/Project";

export async function GET(request: Request) {
    await dbConnect();

    const { searchParams } = new URL(request.url);

    const skip = Number(searchParams.get("skip")) || 0;
    const len = Number(searchParams.get("len")) || (skip === 0 ? 10 : 5);
    const projects = await Project.find().skip(Number(skip)).limit(Number(len));
    return Response.json({projects})
}