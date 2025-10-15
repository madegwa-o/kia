import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"

import { connectToDatabase } from "@/lib/db"
import { User } from "@/models/User"

export async function POST(request: Request) {
    try {
        const session = await getServerSession()
        if (!session?.user?.email) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
        }

        const subscription = await request.json()

        await connectToDatabase()
        const user = await User.findOneAndUpdate(
            { email: session.user.email },
            { pushSubscription: subscription },
            { new: true },
        )

        if (!user) {
            return NextResponse.json({ error: "User not found" }, { status: 404 })
        }

        return NextResponse.json({
            success: true,
            message: "Push subscription saved successfully",
        })
    } catch (error) {
        console.error("Error saving push subscription:", error)
        return NextResponse.json({ error: "Failed to save push subscription" }, { status: 500 })
    }
}
