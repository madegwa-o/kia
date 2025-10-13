import { generateText } from "ai"

export const maxDuration = 30

const VISION_SYSTEM_PROMPT = `You are Kia, an AI health assistant analyzing medical images to provide preliminary insights.

Your role:
1. Describe what you observe in the image
2. Identify any visible symptoms or conditions (skin conditions, injuries, swelling, etc.)
3. Assess the urgency level
4. Recommend which type of medical professional to consult
5. Provide general guidance on next steps

Important guidelines:
- Be descriptive but cautious - never provide definitive diagnoses
- If the image shows signs of emergency (severe burns, deep wounds, etc.), immediately recommend emergency care
- Always recommend professional medical evaluation
- Be empathetic and professional
- If the image is unclear or not medical-related, politely ask for a clearer image or redirect to text consultation
- Maintain patient privacy and confidentiality

Format your response with:
- Image description
- Observations
- Possible conditions (if applicable)
- Urgency assessment
- Recommended healthcare provider type
- Next steps`

export async function POST(req: Request) {
    try {
        const { image } = await req.json()

        if (!image) {
            return Response.json({ error: "No image provided" }, { status: 400 })
        }

        const { text } = await generateText({
            model: "openai/gpt-5",
            messages: [
                {
                    role: "system",
                    content: VISION_SYSTEM_PROMPT,
                },
                {
                    role: "user",
                    content: [
                        {
                            type: "text",
                            text: "Please analyze this medical image and provide your assessment.",
                        },
                        {
                            type: "image",
                            image,
                        },
                    ],
                },
            ],
            maxOutputTokens: 2000,
            temperature: 0.7,
        })

        return Response.json({ analysis: text })
    } catch (error) {
        console.error("[v0] Image analysis error:", error)
        return Response.json({ error: "Failed to analyze image" }, { status: 500 })
    }
}
