"use client"

import type React from "react"

import { useChat } from "@ai-sdk/react"
import { DefaultChatTransport } from "ai"
import { Send, AlertCircle, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { useEffect, useRef } from "react"

export default function ConsultPage() {
    const { messages, sendMessage, status } = useChat({
        transport: new DefaultChatTransport({ api: "/api/chat" }),
    })

    const messagesEndRef = useRef<HTMLDivElement>(null)
    const inputRef = useRef<HTMLInputElement>(null)

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
    }

    useEffect(() => {
        scrollToBottom()
    }, [messages])

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        const formData = new FormData(e.currentTarget)
        const message = formData.get("message") as string

        if (!message.trim()) return

        sendMessage({ text: message })
        e.currentTarget.reset()
        inputRef.current?.focus()
    }

    const isLoading = status === "streaming"

    return (
        <main className="container px-4 py-8 max-w-4xl mx-auto">
            <div className="mb-8">
                <h1 className="font-bold text-3xl mb-2">Consult with Kia</h1>
                <p className="text-muted-foreground">Describe your symptoms and I&#39;ll help guide you to the right care.</p>
            </div>

            <Alert className="mb-6 border-primary/50 bg-primary/5">
                <AlertCircle className="h-4 w-4 text-primary" />
                <AlertDescription className="text-sm">
                    <strong>Important:</strong> Kia provides guidance only and is not a substitute for professional medical
                    advice. If you&#39;re experiencing a medical emergency, call emergency services immediately.
                </AlertDescription>
            </Alert>

            <Card className="mb-6">
                <CardHeader className="border-b">
                    <CardTitle className="text-lg">Conversation</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                    <div className="h-[500px] overflow-y-auto p-6 space-y-4">
                        {messages.length === 0 && (
                            <div className="flex flex-col items-center justify-center h-full text-center">
                                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                                    <span className="font-bold text-2xl text-primary">K</span>
                                </div>
                                <h3 className="font-semibold text-lg mb-2">Start Your Consultation</h3>
                                <p className="text-muted-foreground text-sm max-w-md">
                                    Tell me about your symptoms, and I&#39;ll ask questions to better understand your condition and provide
                                    guidance.
                                </p>
                            </div>
                        )}

                        {messages.map((message) => (
                            <div key={message.id} className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}>
                                <div
                                    className={`max-w-[80%] rounded-lg px-4 py-3 ${
                                        message.role === "user" ? "bg-primary text-primary-foreground" : "bg-muted text-foreground"
                                    }`}
                                >
                                    {message.parts.map((part, index) => {
                                        if (part.type === "text") {
                                            return (
                                                <div key={index} className="whitespace-pre-wrap leading-relaxed text-sm">
                                                    {part.text}
                                                </div>
                                            )
                                        }
                                        return null
                                    })}
                                </div>
                            </div>
                        ))}

                        {isLoading && (
                            <div className="flex justify-start">
                                <div className="bg-muted rounded-lg px-4 py-3">
                                    <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
                                </div>
                            </div>
                        )}

                        <div ref={messagesEndRef} />
                    </div>
                </CardContent>
            </Card>

            <form onSubmit={handleSubmit} className="flex gap-2">
                <input
                    ref={inputRef}
                    name="message"
                    placeholder="Describe your symptoms..."
                    className="flex-1 rounded-lg border border-input bg-background px-4 py-3 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    disabled={isLoading}
                    autoComplete="off"
                />
                <Button type="submit" size="lg" disabled={isLoading}>
                    {isLoading ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                        <>
                            Send
                            <Send className="ml-2 h-4 w-4" />
                        </>
                    )}
                </Button>
            </form>

            <p className="text-center text-muted-foreground text-xs mt-4">
                Your conversation is private and secure. Kia uses AI to provide health guidance.
            </p>
        </main>
    )
}