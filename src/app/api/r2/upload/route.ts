import { type NextRequest, NextResponse } from "next/server"
import { PutObjectCommand } from "@aws-sdk/client-s3"
import { r2Client, BUCKET_NAME } from "@/lib/r2"
import { getServerSession } from "next-auth"

export async function POST(request: NextRequest) {
    try {
        const session = await getServerSession()
        if (!session?.user?.email) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
        }

        const formData = await request.formData()
        const file = formData.get("file") as File

        if (!file) {
            return NextResponse.json({ error: "No file provided" }, { status: 400 })
        }

        // Validate file type
        if (!file.type.startsWith("image/")) {
            return NextResponse.json({ error: "File must be an image" }, { status: 400 })
        }

        // Validate file size (max 5MB)
        if (file.size > 5 * 1024 * 1024) {
            return NextResponse.json({ error: "File size must be less than 5MB" }, { status: 400 })
        }

        // Convert file to buffer
        const bytes = await file.arrayBuffer()
        const buffer = Buffer.from(bytes)

        // Generate unique filename with user email prefix
        const timestamp = Date.now()
        const sanitizedEmail = session.user.email.replace(/[^a-zA-Z0-9]/g, "_")
        const filename = `${sanitizedEmail}/${timestamp}-${file.name.replace(/[^a-zA-Z0-9.-]/g, "_")}`

        // Upload to R2
        const command = new PutObjectCommand({
            Bucket: BUCKET_NAME,
            Key: filename,
            Body: buffer,
            ContentType: file.type,
        })

        await r2Client.send(command)

        // Return the filename and preview URL
        return NextResponse.json({
            success: true,
            filename,
            previewUrl: `/api/r2/images/${encodeURIComponent(filename)}`,
        })
    } catch (error) {
        console.error("Upload error:", error)
        return NextResponse.json({ error: "Upload failed" }, { status: 500 })
    }
}
