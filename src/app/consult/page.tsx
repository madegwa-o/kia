"use client"

import { useEffect, useState, useRef } from "react"
import Vapi from "@vapi-ai/web"
import { Phone, PhoneOff, Mic, MicOff, AlertCircle, Volume2, Loader2, Save, Edit2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"



const VAPI_PUBLIC_KEY = process.env.NEXT_PUBLIC_VAPI_PUBLIC_KEY

interface Message {
    time: string
    type: "user" | "assistant" | "system"
    content: string
}

interface CallData {
    symptoms: string[]
    diagnosis: string
    recommendations: string[]
    specialistType: string
    urgencyLevel: string
    additionalNotes: string
}

export default function ConsultPage() {
    const { data: session } = useSession()
    const [vapi, setVapi] = useState<Vapi | null>(null)
    const [connected, setConnected] = useState(false)
    const [assistantIsSpeaking, setAssistantIsSpeaking] = useState(false)
    const [volumeLevel, setVolumeLevel] = useState(0)
    const [isMuted, setIsMuted] = useState(false)
    const [messages, setMessages] = useState<Message[]>([])
    const [isInitializing, setIsInitializing] = useState(false)
    const messagesEndRef = useRef<HTMLDivElement>(null)

    const [callStartTime, setCallStartTime] = useState<Date | null>(null)
    const [callData, setCallData] = useState<CallData>({
        symptoms: [],
        diagnosis: "",
        recommendations: [],
        specialistType: "",
        urgencyLevel: "ROUTINE",
        additionalNotes: "",
    })
    const [showPreview, setShowPreview] = useState(false)
    const [isSaving, setIsSaving] = useState(false)

    useEffect(() => {
        if (!VAPI_PUBLIC_KEY) {
            console.error("NEXT_PUBLIC_VAPI_PUBLIC_KEY is required")
            return
        }

        const vapiInstance = new Vapi(VAPI_PUBLIC_KEY)
        setVapi(vapiInstance)

        vapiInstance.on("call-start", () => {
            console.log("[v0] Call started")
            setConnected(true)
            setIsInitializing(false)
            setCallStartTime(new Date())
            addMessage("system", "Voice consultation connected")
        })

        vapiInstance.on("call-end", () => {
            console.log("[v0] Call ended")
            setConnected(false)
            setAssistantIsSpeaking(false)
            setVolumeLevel(0)
            setIsInitializing(false)
            addMessage("system", "Voice consultation ended")
            setShowPreview(true)
        })

        vapiInstance.on("speech-start", () => {
            console.log("[v0] Assistant started speaking")
            setAssistantIsSpeaking(true)
        })

        vapiInstance.on("speech-end", () => {
            console.log("[v0] Assistant stopped speaking")
            setAssistantIsSpeaking(false)
        })

        vapiInstance.on("volume-level", (volume: number) => {
            setVolumeLevel(volume)
        })

        vapiInstance.on("message", (message) => {

            if (message.type === "transcript") {
                if (message.transcriptType === "final") {
                    if (message.role === "user") {
                        addMessage("user", message.transcript)
                    } else if (message.role === "assistant") {
                        addMessage("assistant", message.transcript)
                    }
                }
            } else if (message.type === "tool-calls") {

                console.log("[v1] tool call: ", message)

                // Process each tool call
                // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                // @ts-expect-error
                message.toolCalls?.forEach((toolCall) => {
                    const functionName = toolCall.function?.name
                    const args = toolCall.function?.arguments

                    addMessage("system", `Extracting: ${functionName}`)

                    if (functionName === "recordSymptoms" && args?.symptoms) {
                        setCallData((prev) => {
                            const newSymptoms = Array.isArray(args.symptoms) ? args.symptoms : [args.symptoms]
                            const merged = Array.from(new Set([...prev.symptoms, ...newSymptoms])) // prevents duplicates
                            return { ...prev, symptoms: merged }
                        })
                    } else if (functionName === "recordDiagnosis" && args?.diagnosis) {
                        setCallData((prev) => ({ ...prev, diagnosis: args.diagnosis }))
                    } else if (functionName === "recordRecommendations" && args?.recommendations) {
                        setCallData((prev) => ({
                            ...prev,
                            recommendations: Array.isArray(args.recommendations) ? args.recommendations : [args.recommendations],
                        }))
                    } else if (functionName === "recordSpecialist" && args?.specialistType) {
                        setCallData((prev) => ({ ...prev, specialistType: args.specialistType }))
                    } else if (functionName === "recordUrgency" && args?.urgencyLevel) {
                        setCallData((prev) => ({ ...prev, urgencyLevel: args.urgencyLevel }))
                    }
                })
            } else if (message.type === "hang") {
                addMessage("system", "Call ended by assistant")
            }
        })

        vapiInstance.on("error", (error) => {
            console.error("[v0] Vapi error:", error)
            addMessage("system", `Error: ${error.message || error}`)
            setIsInitializing(false)
        })

        return () => {
            vapiInstance.stop()
        }
    }, [])

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
    }, [messages])

    const addMessage = (type: "user" | "assistant" | "system", content: string) => {
        setMessages((prev) => [
            ...prev,
            {
                time: new Date().toLocaleTimeString(),
                type,
                content,
            },
        ])
    }

    const startCall = async () => {
        if (!vapi) return

        try {
            setIsInitializing(true)
            addMessage("system", "Initializing voice consultation...")

            await vapi.start({
                model: {
                    provider: "openai",
                    model: "gpt-4o",
                    messages: [
                        {
                            role: "system",
                            content: `You are Kia, a professional health AI assistant conducting real-time voice consultations.

Your responsibilities:
1. Listen carefully to everything the patient says.
2. As soon as the patient mentions any symptoms, automatically call the tool "recordSymptoms" to record them.
3. As soon as you reach or infer a preliminary assessment, automatically call "recordDiagnosis".
4. When you give any advice, automatically call "recordRecommendations" with the corresponding advice points.
5. When you mention what kind of medical professional should be seen, automatically call "recordSpecialist".
6. When you assess the urgency of the condition, automatically call "recordUrgency".
7. Always use these tools immediately when relevant information appears, even if the user does not explicitly ask you to record anything.

Keep your voice natural, conversational, and empathetic. Speak clearly, in short sentences, and pause for the user’s response. 
If you detect life-threatening symptoms, immediately advise the patient to call emergency services and set urgency to EMERGENCY.`
                        }

                    ],
                    tools: [
                        {
                            type: "function",
                            function: {
                                name: "recordSymptoms",
                                description: "Record the patient's symptoms",
                                parameters: {
                                    type: "object",
                                    properties: {
                                        symptoms: {
                                            type: "array",
                                            items: { type: "string" },
                                            description: "List of symptoms reported by the patient",
                                        },
                                    },
                                    required: ["symptoms"],
                                },
                            },
                        },
                        {
                            type: "function",
                            function: {
                                name: "recordDiagnosis",
                                description: "Record preliminary assessment or diagnosis",
                                parameters: {
                                    type: "object",
                                    properties: {
                                        diagnosis: {
                                            type: "string",
                                            description: "Preliminary assessment of the patient's condition",
                                        },
                                    },
                                    required: ["diagnosis"],
                                },
                            },
                        },
                        {
                            type: "function",
                            function: {
                                name: "recordRecommendations",
                                description: "Record care recommendations",
                                parameters: {
                                    type: "object",
                                    properties: {
                                        recommendations: {
                                            type: "array",
                                            items: { type: "string" },
                                            description: "List of recommended actions or care steps",
                                        },
                                    },
                                    required: ["recommendations"],
                                },
                            },
                        },
                        {
                            type: "function",
                            function: {
                                name: "recordSpecialist",
                                description: "Record which type of medical specialist the patient should see",
                                parameters: {
                                    type: "object",
                                    properties: {
                                        specialistType: {
                                            type: "string",
                                            description:
                                                "Type of medical professional (e.g., General Practitioner, Cardiologist, Dermatologist, Emergency Room)",
                                        },
                                    },
                                    required: ["specialistType"],
                                },
                            },
                        },
                        {
                            type: "function",
                            function: {
                                name: "recordUrgency",
                                description: "Record the urgency level of the patient's condition",
                                parameters: {
                                    type: "object",
                                    properties: {
                                        urgencyLevel: {
                                            type: "string",
                                            enum: ["EMERGENCY", "URGENT", "ROUTINE", "NON_URGENT"],
                                            description: "Urgency level of the condition",
                                        },
                                    },
                                    required: ["urgencyLevel"],
                                },
                            },
                        },
                    ],
                },
                voice: {
                    provider: "11labs",
                    voiceId: "z0gdR3nhVl1Ig2kiEigL",
                },
                transcriber: {
                    provider: "deepgram",
                    model: "nova-2",
                    language: "en-US",
                },
                firstMessage:
                    "Hello, I'm Kia, What brings you in today?",
                endCallMessage: "Thank you for consulting with me. Take care and feel better soon!",
                endCallPhrases: ["goodbye", "bye", "end consultation", "hang up", "that's all"],
                maxDurationSeconds: 1800,
            })
        } catch (error) {
            console.error("[v0] Error starting call:", error)
            addMessage("system", `Failed to start consultation: ${error}`)
            setIsInitializing(false)
        }
    }

    const stopCall = () => {
        if (vapi) {
            vapi.stop()
        }
    }

    const toggleMute = () => {
        if (!vapi) return
        const newMutedState = !isMuted
        vapi.setMuted(newMutedState)
        setIsMuted(newMutedState)
        addMessage("system", newMutedState ? "Microphone muted" : "Microphone unmuted")
    }

    const saveMedicalRecord = async () => {
        if (!session?.user) {
            alert("Please sign in to save medical records")
            return
        }

        setIsSaving(true)

        try {
            const callDuration = callStartTime ? Math.floor((new Date().getTime() - callStartTime.getTime()) / 1000) : 0

            const transcript = messages
                .filter((m) => m.type !== "system")
                .map((m) => `${m.type === "user" ? "Patient" : "Kia"}: ${m.content}`)
                .join("\n\n")

            const response = await fetch("/api/medical-records", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    callDate: callStartTime,
                    callDuration,
                    transcript,
                    ...callData,
                    status: "FINAL",
                }),
            })

            if (!response.ok) throw new Error("Failed to save record")

            alert("Medical record saved successfully!")
            setShowPreview(false)

            // Reset for next consultation
            setMessages([])
            setCallData({
                symptoms: [],
                diagnosis: "",
                recommendations: [],
                specialistType: "",
                urgencyLevel: "ROUTINE",
                additionalNotes: "",
            })
            setCallStartTime(null)
        } catch (error) {
            console.error("Error saving medical record:", error)
            alert("Failed to save medical record. Please try again.")
        } finally {
            setIsSaving(false)
        }
    }

    if (!VAPI_PUBLIC_KEY) {
        return (
            <main className="container px-4 py-8 max-w-4xl mx-auto">
                <Alert variant="destructive">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>
                        Voice consultation is not configured. Please add your VAPI_PUBLIC_KEY to environment variables.
                    </AlertDescription>
                </Alert>
            </main>
        )
    }

    return (
        <main className="container px-4 py-8 max-w-4xl mx-auto">
            <div className="mb-8">
                <h1 className="font-bold text-3xl mb-2">Voice Consultation with Kia</h1>
                <p className="text-muted-foreground">
                    Start a voice conversation to discuss your symptoms and get personalized guidance.
                </p>
            </div>

            <Alert className="mb-6 border-destructive/50 bg-destructive/5">
                <AlertCircle className="h-4 w-4 text-destructive" />
                <AlertDescription className="text-sm">
                    <strong>Medical Disclaimer:</strong> Kia provides guidance only and is not a substitute for professional
                    medical advice, diagnosis, or treatment. If you&#39;re experiencing a medical emergency, call emergency services
                    immediately (911 in the US).
                </AlertDescription>
            </Alert>

            {/* Conversation Transcript */}
            <Card>
                <CardHeader className="border-b">
                    <CardTitle className="text-lg">Conversation Transcript</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                    <div className="h-[500px] overflow-y-auto p-6 space-y-4">
                        {messages.length === 0 && (
                            <div className="flex flex-col items-center justify-center h-full text-center">
                                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                                    <Phone className="h-8 w-8 text-primary" />
                                </div>
                                <h3 className="font-semibold text-lg mb-2">Ready for Voice Consultation</h3>
                                <p className="text-muted-foreground text-sm max-w-md">
                                    Click &#34;Start Consultation&#34; to begin a voice conversation with Kia. Make sure your microphone is
                                    enabled and you&#39;re in a quiet environment.
                                </p>
                            </div>
                        )}

                        {messages.map((message, index) => (
                            <div key={index} className={`flex ${message.type === "user" ? "justify-end" : "justify-start"}`}>
                                <div
                                    className={`max-w-[80%] rounded-lg px-4 py-3 ${
                                        message.type === "user"
                                            ? "bg-primary text-primary-foreground"
                                            : message.type === "assistant"
                                                ? "bg-muted text-foreground"
                                                : "bg-secondary text-secondary-foreground"
                                    }`}
                                >
                                    <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="font-semibold text-xs">
                      {message.type === "user" ? "You" : message.type === "assistant" ? "Kia" : "System"}
                    </span>
                                        <span className="text-xs opacity-70">{message.time}</span>
                                    </div>
                                    <div className="whitespace-pre-wrap leading-relaxed text-sm">{message.content}</div>
                                </div>
                            </div>
                        ))}

                        <div ref={messagesEndRef} />
                    </div>
                </CardContent>
            </Card>
            
            {/* Status Card */}
            <Card className="mb-6">
                <CardHeader className="border-b">
                    <CardTitle className="text-lg flex items-center justify-between">
                        <span>Consultation Status</span>
                        {connected && (
                            <Badge variant={assistantIsSpeaking ? "default" : "secondary"} className="ml-2">
                                {assistantIsSpeaking ? "Kia is speaking" : "Listening"}
                            </Badge>
                        )}
                    </CardTitle>
                </CardHeader>
                <CardContent className="pt-6">
                    <div className="flex flex-col gap-4">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <div className={`h-3 w-3 rounded-full ${connected ? "bg-green-500 animate-pulse" : "bg-gray-300"}`} />
                                <span className="font-medium text-sm">
                  {isInitializing ? "Connecting..." : connected ? "Connected" : "Disconnected"}
                </span>
                            </div>

                            {connected && (
                                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                    <div className="flex items-center gap-2">
                                        <Volume2 className="h-4 w-4" />
                                        <span>{Math.round(volumeLevel * 100)}%</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        {isMuted ? <MicOff className="h-4 w-4 text-destructive" /> : <Mic className="h-4 w-4" />}
                                        <span>{isMuted ? "Muted" : "Active"}</span>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Control Buttons */}
                        <div className="flex gap-3">
                            <Button
                                onClick={startCall}
                                disabled={connected || isInitializing}
                                className="flex-1"
                                size="lg"
                                variant="default"
                            >
                                {isInitializing ? (
                                    <>
                                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                        Connecting...
                                    </>
                                ) : (
                                    <>
                                        <Phone className="mr-2 h-4 w-4" />
                                        Start Consultation
                                    </>
                                )}
                            </Button>

                            <Button onClick={stopCall} disabled={!connected} size="lg" variant="destructive">
                                <PhoneOff className="mr-2 h-4 w-4" />
                                End Call
                            </Button>

                            <Button onClick={toggleMute} disabled={!connected} size="lg" variant="outline">
                                {isMuted ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
                            </Button>
                        </div>
                    </div>
                </CardContent>
            </Card>


            <Dialog open={showPreview} onOpenChange={setShowPreview}>
                <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                        <DialogTitle className="flex items-center gap-2">
                            <Edit2 className="h-5 w-5" />
                            Review Medical Record
                        </DialogTitle>
                        <DialogDescription>
                            Review and edit the information extracted from your consultation before saving.
                        </DialogDescription>
                    </DialogHeader>

                    <div className="space-y-4 py-4">
                        <div>
                            <Label htmlFor="symptoms">Symptoms</Label>
                            <Textarea
                                id="symptoms"
                                value={callData.symptoms.join(", ")}
                                onChange={(e) =>
                                    setCallData((prev) => ({
                                        ...prev,
                                        symptoms: e.target.value.split(",").map((s) => s.trim()),
                                    }))
                                }
                                placeholder="Enter symptoms separated by commas"
                                className="mt-1"
                                rows={3}
                            />
                        </div>

                        <div>
                            <Label htmlFor="diagnosis">Preliminary Assessment</Label>
                            <Textarea
                                id="diagnosis"
                                value={callData.diagnosis}
                                onChange={(e) => setCallData((prev) => ({ ...prev, diagnosis: e.target.value }))}
                                placeholder="Preliminary assessment"
                                className="mt-1"
                                rows={3}
                            />
                        </div>

                        <div>
                            <Label htmlFor="recommendations">Recommendations</Label>
                            <Textarea
                                id="recommendations"
                                value={callData.recommendations.join(", ")}
                                onChange={(e) =>
                                    setCallData((prev) => ({
                                        ...prev,
                                        recommendations: e.target.value.split(",").map((s) => s.trim()),
                                    }))
                                }
                                placeholder="Enter recommendations separated by commas"
                                className="mt-1"
                                rows={3}
                            />
                        </div>

                        <div>
                            <Label htmlFor="specialist">Specialist Type</Label>
                            <Input
                                id="specialist"
                                value={callData.specialistType}
                                onChange={(e) => setCallData((prev) => ({ ...prev, specialistType: e.target.value }))}
                                placeholder="e.g., General Practitioner, Cardiologist"
                                className="mt-1"
                            />
                        </div>

                        <div>
                            <Label htmlFor="urgency">Urgency Level</Label>
                            <Select
                                value={callData.urgencyLevel}
                                onValueChange={(value) => setCallData((prev) => ({ ...prev, urgencyLevel: value }))}
                            >
                                <SelectTrigger className="mt-1">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="EMERGENCY">Emergency</SelectItem>
                                    <SelectItem value="URGENT">Urgent</SelectItem>
                                    <SelectItem value="ROUTINE">Routine</SelectItem>
                                    <SelectItem value="NON_URGENT">Non-Urgent</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        <div>
                            <Label htmlFor="notes">Additional Notes</Label>
                            <Textarea
                                id="notes"
                                value={callData.additionalNotes}
                                onChange={(e) => setCallData((prev) => ({ ...prev, additionalNotes: e.target.value }))}
                                placeholder="Add any additional notes"
                                className="mt-1"
                                rows={3}
                            />
                        </div>
                    </div>

                    <div className="flex gap-3">
                        <Button onClick={() => setShowPreview(false)} variant="outline" className="flex-1">
                            Cancel
                        </Button>
                        <Button onClick={saveMedicalRecord} disabled={isSaving} className="flex-1">
                            {isSaving ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    Saving...
                                </>
                            ) : (
                                <>
                                    <Save className="mr-2 h-4 w-4" />
                                    Save Record
                                </>
                            )}
                        </Button>
                    </div>
                </DialogContent>
            </Dialog>
        </main>
    )
}
