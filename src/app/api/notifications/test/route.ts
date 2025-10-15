import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { connectToDatabase } from "@/lib/db"
import { User } from "@/models/User"
import { sendPushNotification } from "@/lib/push-notifications"

export async function POST() {
    try {
        const session = await getServerSession()
        if (!session?.user?.email) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
        }

        await connectToDatabase()
        const user = await User.findOne({ email: session.user.email })

        if (!user?.pushSubscription) {
            return NextResponse.json(
                { error: "No push subscription found. Please enable notifications first." },
                { status: 400 },
            )
        }

        const result = await sendPushNotification(user.pushSubscription, {
            title: "Test Notification from Kia",
            body: "Your push notifications are working perfectly!",
            icon: "/android-chrome-192x192.png",
            badge: "/favicon-32x32.png",
            data: { type: "test" },
        })

        if (result.success) {
            return NextResponse.json({
                success: true,
                message: "Test notification sent successfully",
            })
        } else {
            return NextResponse.json({ error: "Failed to send test notification" }, { status: 500 })
        }
    } catch (error) {
        console.error("Error sending test notification:", error)
        return NextResponse.json({ error: "Failed to send test notification" }, { status: 500 })
    }
}
