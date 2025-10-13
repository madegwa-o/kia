"use client"

import type React from "react"

import { useState } from "react"
import { Upload, X, Loader2, AlertCircle, ImageIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"

export default function ScanPage() {
    const [selectedImage, setSelectedImage] = useState<string | null>(null)
    const [analysis, setAnalysis] = useState<string | null>(null)
    const [isAnalyzing, setIsAnalyzing] = useState(false)
    const [error, setError] = useState<string | null>(null)

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (!file) return

        // Check file size (max 5MB)
        if (file.size > 5 * 1024 * 1024) {
            setError("Image size must be less than 5MB")
            return
        }

        // Check file type
        if (!file.type.startsWith("image/")) {
            setError("Please upload a valid image file")
            return
        }

        const reader = new FileReader()
        reader.onloadend = () => {
            setSelectedImage(reader.result as string)
            setAnalysis(null)
            setError(null)
        }
        reader.readAsDataURL(file)
    }

    const handleAnalyze = async () => {
        if (!selectedImage) return

        setIsAnalyzing(true)
        setError(null)

        try {
            const response = await fetch("/api/scan-image", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ image: selectedImage }),
            })

            if (!response.ok) {
                throw new Error("Failed to analyze image")
            }

            const data = await response.json()
            setAnalysis(data.analysis)
        } catch (err) {
            setError("Failed to analyze image. Please try again.")
            console.error("[v0] Analysis error:", err)
        } finally {
            setIsAnalyzing(false)
        }
    }

    const handleClear = () => {
        setSelectedImage(null)
        setAnalysis(null)
        setError(null)
    }

    return (
        <main className="container px-4 py-8 max-w-4xl mx-auto">
            <div className="mb-8">
                <h1 className="font-bold text-3xl mb-2">Scan Medical Image</h1>
                <p className="text-muted-foreground">Upload an image for AI-powered preliminary analysis.</p>
            </div>

            <Alert className="mb-6 border-primary/50 bg-primary/5">
                <AlertCircle className="h-4 w-4 text-primary" />
                <AlertDescription className="text-sm">
                    <strong>Important:</strong> Image analysis provides preliminary insights only. Always consult a healthcare
                    professional for proper diagnosis and treatment. For emergencies, call emergency services immediately.
                </AlertDescription>
            </Alert>

            <div className="grid gap-6 md:grid-cols-2">
                {/* Upload Section */}
                <Card>
                    <CardHeader>
                        <CardTitle className="text-lg">Upload Image</CardTitle>
                    </CardHeader>
                    <CardContent>
                        {!selectedImage ? (
                            <label className="flex flex-col items-center justify-center h-64 border-2 border-dashed border-border rounded-lg cursor-pointer hover:border-primary/50 transition-colors">
                                <div className="flex flex-col items-center justify-center gap-2 text-center p-4">
                                    <Upload className="h-10 w-10 text-muted-foreground" />
                                    <p className="font-medium text-sm">Click to upload image</p>
                                    <p className="text-muted-foreground text-xs">PNG, JPG up to 5MB</p>
                                </div>
                                <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
                            </label>
                        ) : (
                            <div className="relative">
                                <img
                                    src={selectedImage || "/placeholder.svg"}
                                    alt="Uploaded medical image"
                                    className="w-full h-64 object-contain rounded-lg bg-muted"
                                />
                                <Button
                                    variant="destructive"
                                    size="icon"
                                    className="absolute top-2 right-2"
                                    onClick={handleClear}
                                    disabled={isAnalyzing}
                                >
                                    <X className="h-4 w-4" />
                                </Button>
                            </div>
                        )}

                        {error && (
                            <Alert variant="destructive" className="mt-4">
                                <AlertCircle className="h-4 w-4" />
                                <AlertDescription className="text-sm">{error}</AlertDescription>
                            </Alert>
                        )}

                        {selectedImage && !analysis && (
                            <Button className="w-full mt-4" onClick={handleAnalyze} disabled={isAnalyzing}>
                                {isAnalyzing ? (
                                    <>
                                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                        Analyzing...
                                    </>
                                ) : (
                                    <>
                                        <ImageIcon className="mr-2 h-4 w-4" />
                                        Analyze Image
                                    </>
                                )}
                            </Button>
                        )}
                    </CardContent>
                </Card>

                {/* Analysis Section */}
                <Card>
                    <CardHeader>
                        <CardTitle className="text-lg">Analysis Results</CardTitle>
                    </CardHeader>
                    <CardContent>
                        {!analysis && !isAnalyzing && (
                            <div className="flex flex-col items-center justify-center h-64 text-center">
                                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-muted">
                                    <ImageIcon className="h-8 w-8 text-muted-foreground" />
                                </div>
                                <p className="text-muted-foreground text-sm">Upload and analyze an image to see results here.</p>
                            </div>
                        )}

                        {isAnalyzing && (
                            <div className="flex flex-col items-center justify-center h-64">
                                <Loader2 className="h-10 w-10 animate-spin text-primary mb-4" />
                                <p className="text-muted-foreground text-sm">Analyzing your image...</p>
                            </div>
                        )}

                        {analysis && (
                            <div className="space-y-4">
                                <div className="prose prose-sm max-w-none dark:prose-invert">
                                    <div className="whitespace-pre-wrap leading-relaxed text-sm">{analysis}</div>
                                </div>
                                <Button variant="outline" className="w-full bg-transparent" onClick={handleClear}>
                                    Analyze Another Image
                                </Button>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>

            <Card className="mt-6 border-muted">
                <CardContent className="pt-6">
                    <h3 className="font-semibold text-sm mb-3">Tips for Best Results</h3>
                    <ul className="space-y-2 text-muted-foreground text-sm">
                        <li className="flex gap-2">
                            <span className="text-primary">•</span>
                            <span>Ensure good lighting and clear focus</span>
                        </li>
                        <li className="flex gap-2">
                            <span className="text-primary">•</span>
                            <span>Include the affected area clearly in the frame</span>
                        </li>
                        <li className="flex gap-2">
                            <span className="text-primary">•</span>
                            <span>Avoid blurry or low-resolution images</span>
                        </li>
                        <li className="flex gap-2">
                            <span className="text-primary">•</span>
                            <span>Remove any identifying information for privacy</span>
                        </li>
                    </ul>
                </CardContent>
            </Card>
        </main>
    )
}
