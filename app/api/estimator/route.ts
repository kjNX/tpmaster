import dbConnect from "@/lib/mongodb";
import Estimator from "@/models/Estimator";
import {NextResponse} from "next/server";

export async function GET() {
    try {
        await dbConnect();
        const estimators = await Estimator.find()

        return NextResponse.json({ estimators }, { status: 200 });
    } catch (error) {
        console.error("Failed to fetch estimators:", error);
        return NextResponse.json(
            { error: "Internal Server Error" },
            { status: 500 }
        );
    }
}