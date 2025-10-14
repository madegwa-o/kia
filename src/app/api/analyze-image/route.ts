// api/analyze-image/page.tsx
import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({
    baseURL: 'https://openrouter.ai/api/v1',
    apiKey: process.env.OPENROUTER_API_KEY,
    defaultHeaders: {
        "HTTP-Referer": process.env.NEXTAUTH_URL || "", // Optional. Site URL for rankings on openrouter.ai.
        "X-Title": "KIA.AI", // Optional. Site title for rankings on openrouter.ai.
    },
});

interface ErrorResponse {
    status?: number;
    message?: string;
}

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { imageUrl, prompt } = body;

        if (!imageUrl) {
            return NextResponse.json(
                { error: 'Image URL is required' },
                { status: 400 }
            );
        }

        if (!prompt) {
            return NextResponse.json(
                { error: 'Prompt is required' },
                { status: 400 }
            );
        }

        console.log('image url: ', imageUrl);

        const fullImageUrl = `${process.env.NEXTAUTH_URL}/${imageUrl}`;

        console.log('full image url: ', fullImageUrl);
        // Validate URL format (supports both http/https URLs and base64)
        if (!fullImageUrl.startsWith('http://') &&
            !fullImageUrl.startsWith('https://') &&
            !fullImageUrl.startsWith('data:image/')) {
            return NextResponse.json(
                { error: 'Invalid image format. Please provide a valid URL or base64 image.' },
                { status: 400 }
            );
        }

        // Call OpenRouter API with custom user prompt
        const completion = await openai.chat.completions.create({
            model: 'google/gemini-2.5-flash-image',
            messages: [
                {
                    role: 'user',
                    content: [
                        {
                            type: 'text',
                            text: prompt,
                        },
                        {
                            type: 'image_url',
                            image_url: {
                                url: fullImageUrl,
                            },
                        },
                    ],
                },
            ],
            max_tokens: 1500,
            temperature: 0.7,
        });

        const analysis = completion.choices[0]?.message?.content;

        if (!analysis) {
            return NextResponse.json(
                { error: 'No analysis generated' },
                { status: 500 }
            );
        }

        return NextResponse.json({
            analysis,
            model: completion.model,
            usage: completion.usage,
        });
    } catch (error) {
        const err = error as ErrorResponse;
        console.error('Error analyzing image:', error);

        // Handle specific OpenRouter errors
        if (err.status === 401) {
            return NextResponse.json(
                { error: 'Invalid API key. Please check your OpenRouter API configuration.' },
                { status: 401 }
            );
        }

        if (err.status === 429) {
            return NextResponse.json(
                { error: 'Rate limit exceeded. Please try again later.' },
                { status: 429 }
            );
        }

        return NextResponse.json(
            {
                error: err.message || 'Failed to analyze image. Please try again.',
                details: process.env.NODE_ENV === 'development' ? String(error) : undefined
            },
            { status: 500 }
        );
    }
}

// Optional: Add GET method to check API status
export async function GET() {
    return NextResponse.json({
        status: 'ok',
        message: 'Medical image analysis API is running',
        endpoint: '/api/analyze',
        method: 'POST',
        requiredFields: ['imageUrl', 'prompt'],
    });
}