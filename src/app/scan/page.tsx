"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Upload, X, Loader2, AlertCircle, ImageIcon, Save, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"

interface MedicalImage {
    imageLabel: string
    imageUrl: string
}

export default function ScanPage() {
    const { data: session, status } = useSession()
    const router = useRouter()
    const [file, setFile] = useState<File | null>(null)
    const [previewUrl, setPreviewUrl] = useState<string>("")
    const [uploadedFilename, setUploadedFilename] = useState<string>("")
    const [imageLabel, setImageLabel] = useState<string>("")
    const [uploading, setUploading] = useState(false)
    const [saving, setSaving] = useState(false)
    const [savedImages, setSavedImages] = useState<MedicalImage[]>([])
    const [selectedImage, setSelectedImage] = useState<MedicalImage | null>(null)
    const [analysis, setAnalysis] = useState<string>("")
    const [isAnalyzing, setIsAnalyzing] = useState(false)
    const [error, setError] = useState<string>("")
    const [promptDialogOpen, setPromptDialogOpen] = useState(false)
    const [analysisPrompt, setAnalysisPrompt] = useState("")
    const [imageToAnalyze, setImageToAnalyze] = useState<string>("")

    // Redirect to signin if not authenticated
    useEffect(() => {
        if (status === "unauthenticated") {
            router.push(`/signin?callbackUrl=${encodeURIComponent("/scan")}`)
        }
    }, [status, router])

    // Fetch user's saved medical images
    useEffect(() => {
        if (session?.user) {
            fetchSavedImages()
        }
    }, [session])

    const fetchSavedImages = async () => {
        try {
            const response = await fetch("/api/user/medical-images")
            const data = await response.json()
            if (data.images) {
                setSavedImages(data.images)
            }
        } catch (error) {
            console.error("Error fetching saved images:", error)
        }
    }

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFile = e.target.files?.[0]
        if (!selectedFile) return

        // Check file size (max 5MB)
        if (selectedFile.size > 5 * 1024 * 1024) {
            setError("Image size must be less than 5MB")
            return
        }

        // Check file type
        if (!selectedFile.type.startsWith("image/")) {
            setError("Please upload a valid image file")
            return
        }

        setFile(selectedFile)
        const url = URL.createObjectURL(selectedFile)
        setPreviewUrl(url)
        setError("")
        setAnalysis("")
        setSelectedImage(null)
    }

    const handleUpload = async () => {
        if (!file) return

        setUploading(true)
        setError("")
        const formData = new FormData()
        formData.append("file", file)

        try {
            const response = await fetch("/api/r2/upload", {
                method: "POST",
                body: formData,
            })

            const data = await response.json()

            if (data.success) {
                setUploadedFilename(data.filename)
                setPreviewUrl(data.previewUrl)
                setError("")
            } else {
                setError(data.error || "Upload failed")
            }
        } catch (error) {
            console.error("Upload error:", error)
            setError("Upload failed. Please try again.")
        } finally {
            setUploading(false)
        }
    }

    const handleSaveToProfile = async () => {
        if (!uploadedFilename || !imageLabel.trim()) {
            setError("Please upload an image and provide a label")
            return
        }

        setSaving(true)
        setError("")

        try {
            const response = await fetch("/api/user/medical-images", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    imageLabel: imageLabel.trim(),
                    imageUrl: uploadedFilename,
                }),
            })

            const data = await response.json()

            if (data.success) {
                setSavedImages(data.images)
                setFile(null)
                setPreviewUrl("")
                setUploadedFilename("")
                setImageLabel("")
                setError("")
            } else {
                setError(data.error || "Failed to save image")
            }
        } catch (error) {
            console.error("Save error:", error)
            setError("Failed to save image. Please try again.")
        } finally {
            setSaving(false)
        }
    }

    const handleDeleteImage = async (imageUrl: string) => {
        try {
            const response = await fetch("/api/user/medical-images", {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ imageUrl }),
            })

            const data = await response.json()

            if (data.success) {
                setSavedImages(data.images)
                if (selectedImage?.imageUrl === imageUrl) {
                    setSelectedImage(null)
                    setAnalysis("")
                }
            }
        } catch (error) {
            console.error("Delete error:", error)
            setError("Failed to delete image")
        }
    }

    const handleAnalyze = async (imageUrl: string, prompt: string) => {
        setIsAnalyzing(true)
        setError("")
        setAnalysis("")

        try {
            const fullImageUrl = `/api/r2/images/${encodeURIComponent(imageUrl)}`
            const response = await fetch("/api/analyze-image", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ imageUrl: fullImageUrl, prompt }),
            })

            const data = await response.json()

            if (response.ok) {
                setAnalysis(data.analysis)
            } else {
                setError(data.error || "Failed to analyze image")
            }
        } catch (error) {
            console.error("Analysis error:", error)
            setError("Failed to analyze image. Please try again.")
        } finally {
            setIsAnalyzing(false)
        }
    }

    const openPromptDialog = (imageUrl: string) => {
        setImageToAnalyze(imageUrl)
        setAnalysisPrompt(
            "Analyze this medical image and provide:\n1. Visual observations\n2. Possible conditions or concerns\n3. Urgency level (Low/Medium/High)\n4. Recommended healthcare provider to consult\n5. Important disclaimers",
        )
        setPromptDialogOpen(true)
    }

    const handleSubmitAnalysis = () => {
        if (!analysisPrompt.trim()) {
            setError("Please enter a prompt for analysis")
            return
        }
        setPromptDialogOpen(false)
        handleAnalyze(imageToAnalyze, analysisPrompt)
    }

    const handleClear = () => {
        setFile(null)
        setPreviewUrl("")
        setUploadedFilename("")
        setImageLabel("")
        setSelectedImage(null)
        setAnalysis("")
        setError("")
    }

    if (status === "loading") {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
        )
    }

    if (!session) {
        return null
    }

    return (
        <main className="container px-4 py-8 max-w-6xl mx-auto">
            <div className="mb-8">
                <h1 className="font-bold text-3xl mb-2">Scan Medical Image</h1>
                <p className="text-muted-foreground">Upload and manage your medical images for AI-powered analysis.</p>
            </div>

            <Alert className="mb-6 border-primary/50 bg-primary/5">
                <AlertCircle className="h-4 w-4 text-primary" />
                <AlertDescription className="text-sm">
                    <strong>Important:</strong> Image analysis provides preliminary insights only. Always consult a healthcare
                    professional for proper diagnosis and treatment. For emergencies, call emergency services immediately.
                </AlertDescription>
            </Alert>

            {error && (
                <Alert variant="destructive" className="mb-6">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription className="text-sm">{error}</AlertDescription>
                </Alert>
            )}

            <div className="grid gap-6 lg:grid-cols-3">
                {/* Upload Section */}
                <Card className="lg:col-span-1">
                    <CardHeader>
                        <CardTitle className="text-lg">Upload New Image</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {!previewUrl ? (
                            <label className="flex flex-col items-center justify-center h-48 border-2 border-dashed border-border rounded-lg cursor-pointer hover:border-primary/50 transition-colors">
                                <div className="flex flex-col items-center justify-center gap-2 text-center p-4">
                                    <Upload className="h-10 w-10 text-muted-foreground" />
                                    <p className="font-medium text-sm">Click to upload</p>
                                    <p className="text-muted-foreground text-xs">PNG, JPG up to 5MB</p>
                                </div>
                                <input type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
                            </label>
                        ) : (
                            <div className="space-y-4">
                                <div className="relative">
                                    <img
                                        src={previewUrl || "/placeholder.svg"}
                                        alt="Preview"
                                        className="w-full h-48 object-contain rounded-lg bg-muted"
                                    />
                                    <Button variant="destructive" size="icon" className="absolute top-2 right-2" onClick={handleClear}>
                                        <X className="h-4 w-4" />
                                    </Button>
                                </div>

                                {!uploadedFilename ? (
                                    <Button className="w-full" onClick={handleUpload} disabled={uploading}>
                                        {uploading ? (
                                            <>
                                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                                Uploading...
                                            </>
                                        ) : (
                                            <>
                                                <Upload className="mr-2 h-4 w-4" />
                                                Upload to Cloud
                                            </>
                                        )}
                                    </Button>
                                ) : (
                                    <div className="space-y-3">
                                        <div>
                                            <Label htmlFor="imageLabel">Image Label</Label>
                                            <Input
                                                id="imageLabel"
                                                placeholder="e.g., X-Ray - Left Knee"
                                                value={imageLabel}
                                                onChange={(e) => setImageLabel(e.target.value)}
                                            />
                                        </div>
                                        <Button className="w-full" onClick={handleSaveToProfile} disabled={saving}>
                                            {saving ? (
                                                <>
                                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                                    Saving...
                                                </>
                                            ) : (
                                                <>
                                                    <Save className="mr-2 h-4 w-4" />
                                                    Save to Profile
                                                </>
                                            )}
                                        </Button>
                                    </div>
                                )}
                            </div>
                        )}
                    </CardContent>
                </Card>

                {/* Saved Images Section */}
                <Card className="lg:col-span-1">
                    <CardHeader>
                        <CardTitle className="text-lg">My Medical Images</CardTitle>
                    </CardHeader>
                    <CardContent>
                        {savedImages.length === 0 ? (
                            <div className="flex flex-col items-center justify-center h-48 text-center">
                                <ImageIcon className="h-12 w-12 text-muted-foreground mb-2" />
                                <p className="text-muted-foreground text-sm">No saved images yet</p>
                            </div>
                        ) : (
                            <div className="space-y-3 max-h-[500px] overflow-y-auto">
                                {savedImages.map((img, index) => (
                                    <div
                                        key={index}
                                        className={`border rounded-lg p-3 cursor-pointer transition-colors ${
                                            selectedImage?.imageUrl === img.imageUrl
                                                ? "border-primary bg-primary/5"
                                                : "border-border hover:border-primary/50"
                                        }`}
                                        onClick={() => setSelectedImage(img)}
                                    >
                                        <div className="flex items-start gap-3">
                                            <img
                                                src={`/api/r2/images/${encodeURIComponent(img.imageUrl)}`}
                                                alt={img.imageLabel}
                                                className="w-16 h-16 object-cover rounded"
                                            />
                                            <div className="flex-1 min-w-0">
                                                <p className="font-medium text-sm truncate">{img.imageLabel}</p>
                                                <div className="flex gap-2 mt-2">
                                                    <Button
                                                        size="sm"
                                                        variant="outline"
                                                        className="h-7 text-xs bg-transparent"
                                                        onClick={(e) => {
                                                            e.stopPropagation()
                                                            openPromptDialog(img.imageUrl)
                                                        }}
                                                    >
                                                        Analyze
                                                    </Button>
                                                    <Button
                                                        size="sm"
                                                        variant="ghost"
                                                        className="h-7 text-xs text-destructive"
                                                        onClick={(e) => {
                                                            e.stopPropagation()
                                                            handleDeleteImage(img.imageUrl)
                                                        }}
                                                    >
                                                        <Trash2 className="h-3 w-3" />
                                                    </Button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </CardContent>
                </Card>

                {/* Analysis Section */}
                <Card className="lg:col-span-1">
                    <CardHeader>
                        <CardTitle className="text-lg">Analysis Results</CardTitle>
                    </CardHeader>
                    <CardContent>
                        {!analysis && !isAnalyzing && (
                            <div className="flex flex-col items-center justify-center h-48 text-center">
                                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-muted">
                                    <ImageIcon className="h-8 w-8 text-muted-foreground" />
                                </div>
                                <p className="text-muted-foreground text-sm">Select an image and click Analyze to see results.</p>
                            </div>
                        )}

                        {isAnalyzing && (
                            <div className="flex flex-col items-center justify-center h-48">
                                <Loader2 className="h-10 w-10 animate-spin text-primary mb-4" />
                                <p className="text-muted-foreground text-sm">Analyzing your image...</p>
                            </div>
                        )}

                        {analysis && (
                            <div className="space-y-4">
                                {selectedImage && (
                                    <div className="mb-4">
                                        <img
                                            src={`/api/r2/images/${encodeURIComponent(selectedImage.imageUrl)}`}
                                            alt={selectedImage.imageLabel}
                                            className="w-full h-32 object-contain rounded-lg bg-muted"
                                        />
                                        <p className="text-sm font-medium mt-2">{selectedImage.imageLabel}</p>
                                    </div>
                                )}
                                <div className="prose prose-sm max-w-none dark:prose-invert">
                                    <div className="whitespace-pre-wrap leading-relaxed text-sm">{analysis}</div>
                                </div>
                                <Button variant="outline" className="w-full bg-transparent" onClick={() => setAnalysis("")}>
                                    Clear Analysis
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

            <Dialog open={promptDialogOpen} onOpenChange={setPromptDialogOpen}>
                <DialogContent className="sm:max-w-[500px]">
                    <DialogHeader>
                        <DialogTitle>Customize Analysis Prompt</DialogTitle>
                        <DialogDescription>
                            Enter specific instructions for the AI to analyze your medical image. Be as detailed as you need.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 py-4">
                        <div className="space-y-2">
                            <Label htmlFor="prompt">Analysis Instructions</Label>
                            <Textarea
                                id="prompt"
                                placeholder="What would you like the AI to analyze in this image?"
                                value={analysisPrompt}
                                onChange={(e) => setAnalysisPrompt(e.target.value)}
                                rows={8}
                                className="resize-none"
                            />
                            <p className="text-xs text-muted-foreground">
                                Example: &#34;Focus on the skin lesion on the left arm and assess if it shows signs of infection&#34;
                            </p>
                        </div>
                    </div>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setPromptDialogOpen(false)}>
                            Cancel
                        </Button>
                        <Button onClick={handleSubmitAnalysis} disabled={!analysisPrompt.trim()}>
                            Analyze Image
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </main>
    )
}
