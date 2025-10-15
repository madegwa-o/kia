import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { connectToDatabase } from "@/lib/db"
import { User } from "@/models/User"
import { sendPushNotification, type NotificationPayload } from "@/lib/push-notifications"

export async function POST(request: Request) {
    try {
        const session = await getServerSession()
        if (!session?.user?.email) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
        }

        const { title, body, icon, data, targetUserId } = await request.json()

        await connectToDatabase()

        // If targetUserId is provided, send to specific user, otherwise send to current user
        const targetEmail = targetUserId ? (await User.findById(targetUserId))?.email : session.user.email

        if (!targetEmail) {
            return NextResponse.json({ error: "User not found" }, { status: 404 })
        }

        const user = await User.findOne({ email: targetEmail })

        if (!user?.pushSubscription) {
            return NextResponse.json({ error: "User has not subscribed to push notifications" }, { status: 400 })
        }

        const payload: NotificationPayload = {
            title,
            body,
            icon: icon || "/android-chrome-192x192.png",
            badge: "/favicon-32x32.png",
            data: data || {},
        }

        const result = await sendPushNotification(user.pushSubscription, payload)

        if (result.success) {
            return NextResponse.json({
                success: true,
                message: "Notification sent successfully",
            })
        } else {
            return NextResponse.json({ error: "Failed to send notification" }, { status: 500 })
        }
    } catch (error) {
        console.error("Error sending notification:", error)
        return NextResponse.json({ error: "Failed to send notification" }, { status: 500 })
    }
}
