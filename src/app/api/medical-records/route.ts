import { type NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { connectToDatabase } from "@/lib/db"
import { MedicalRecord } from "@/models/MedicalRecord"

export async function POST(req: NextRequest) {
    try {
        const session = await getServerSession()

        if (!session?.user?.email) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
        }

        await connectToDatabase()

        const body = await req.json()
        const {
            callDate,
            callDuration,
            transcript,
            symptoms,
            diagnosis,
            recommendations,
            specialistType,
            urgencyLevel,
            additionalNotes,
            status,
        } = body

        // Create medical record
        const record = await MedicalRecord.create({
            userId: session.user.id,
            callDate: callDate || new Date(),
            callDuration: callDuration || 0,
            transcript: transcript || "",
            symptoms: symptoms || [],
            diagnosis: diagnosis || "",
            recommendations: recommendations || [],
            specialistType: specialistType || "",
            urgencyLevel: urgencyLevel || "ROUTINE",
            additionalNotes: additionalNotes || "",
            status: status || "FINAL",
        })

        return NextResponse.json({
            success: true,
            record,
        })
    } catch (error) {
        console.error("Error saving medical record:", error)
        return NextResponse.json({ error: "Failed to save medical record" }, { status: 500 })
    }
}

export async function GET(req: NextRequest) {
    try {
        const session = await getServerSession()

        if (!session?.user?.email) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
        }

        await connectToDatabase()

        // Get all medical records for the user
        const records = await MedicalRecord.find({ userId: session.user.id }).sort({ createdAt: -1 })

        return NextResponse.json({
            success: true,
            records,
        })
    } catch (error) {
        console.error("Error fetching medical records:", error)
        return NextResponse.json({ error: "Failed to fetch medical records" }, { status: 500 })
    }
}
