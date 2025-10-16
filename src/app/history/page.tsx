"use client"

import { useState, useEffect } from "react"
import { Calendar, Clock, AlertCircle, TrendingUp, Activity, Brain, FileText, ChevronDown, ChevronUp, Loader2, AlertTriangle, Info } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface MedicalRecord {
	_id: string
	callDate: string
	callDuration: number
	symptoms: string[]
	diagnosis: string
	recommendations: string[]
	specialistType: string
	urgencyLevel: string
	additionalNotes: string
	status: string
	createdAt: string
}

interface PredictionResult {
	condition: string
	riskLevel: "HIGH" | "MODERATE" | "LOW"
	probability: number
	basedOn: string[]
	recommendations: string[]
	timeframe: string
}

export default function History() {
	const [records, setRecords] = useState<MedicalRecord[]>([])
	const [loading, setLoading] = useState(true)
	const [analyzing, setAnalyzing] = useState(false)
	const [predictions, setPredictions] = useState<PredictionResult[]>([])
	const [expandedRecord, setExpandedRecord] = useState<string | null>(null)
	const [error, setError] = useState("")

	useEffect(() => {
		fetchMedicalHistory()
	}, [])

	const fetchMedicalHistory = async () => {
		try {
			setLoading(true)
			const response = await fetch("/api/medical-records")
			const data = await response.json()

			if (data.success) {
				setRecords(data.records)
			} else {
				setError("Failed to load medical history")
			}
		} catch (err) {
			setError("An error occurred while fetching your medical history")
			console.error(err)
		} finally {
			setLoading(false)
		}
	}

	const analyzeForPredictions = async () => {
		setAnalyzing(true)
		try {
			// Simulate AI analysis - in production, this would call your AI API
			await new Promise(resolve => setTimeout(resolve, 2000))

			// Mock predictions based on medical history patterns
			const mockPredictions: PredictionResult[] = generatePredictions(records)
			setPredictions(mockPredictions)
		} catch (err) {
			console.error("Analysis error:", err)
		} finally {
			setAnalyzing(false)
		}
	}

	const generatePredictions = (records: MedicalRecord[]): PredictionResult[] => {
		if (records.length === 0) return []

		const allSymptoms = records.flatMap(r => r.symptoms)
		const predictions: PredictionResult[] = []

		// Pattern detection logic
		const symptomFrequency: { [key: string]: number } = {}
		allSymptoms.forEach(symptom => {
			const normalized = symptom.toLowerCase()
			symptomFrequency[normalized] = (symptomFrequency[normalized] || 0) + 1
		})

		// Generate predictions based on patterns
		if (symptomFrequency['headache'] >= 3 || symptomFrequency['migraine'] >= 2) {
			predictions.push({
				condition: "Chronic Migraine Disorder",
				riskLevel: "MODERATE",
				probability: 65,
				basedOn: ["Recurring headache patterns", "Frequency of episodes"],
				recommendations: [
					"Keep a headache diary to identify triggers",
					"Consider consultation with a neurologist",
					"Evaluate sleep patterns and stress levels"
				],
				timeframe: "6-12 months"
			})
		}

		if (symptomFrequency['fatigue'] >= 3 || symptomFrequency['tired'] >= 3) {
			predictions.push({
				condition: "Chronic Fatigue Syndrome Risk",
				riskLevel: "LOW",
				probability: 35,
				basedOn: ["Persistent fatigue reports", "Duration of symptoms"],
				recommendations: [
					"Blood work to check for deficiencies",
					"Sleep study evaluation",
					"Lifestyle and dietary assessment"
				],
				timeframe: "3-6 months"
			})
		}

		if (records.some(r => r.urgencyLevel === "URGENT" || r.urgencyLevel === "EMERGENCY")) {
			predictions.push({
				condition: "Stress-Related Health Issues",
				riskLevel: "MODERATE",
				probability: 55,
				basedOn: ["History of urgent health events", "Symptom severity patterns"],
				recommendations: [
					"Regular stress management evaluation",
					"Consider mental health screening",
					"Establish preventive care routine"
				],
				timeframe: "Ongoing"
			})
		}

		return predictions
	}

	const getRiskColor = (level: string) => {
		switch (level) {
			case "HIGH": return "text-red-600 bg-red-50 border-red-200"
			case "MODERATE": return "text-orange-600 bg-orange-50 border-orange-200"
			case "LOW": return "text-green-600 bg-green-50 border-green-200"
			default: return "text-gray-600 bg-gray-50 border-gray-200"
		}
	}

	const getUrgencyColor = (level: string) => {
		switch (level) {
			case "EMERGENCY": return "text-red-600"
			case "URGENT": return "text-orange-600"
			case "ROUTINE": return "text-blue-600"
			case "NON_URGENT": return "text-green-600"
			default: return "text-gray-600"
		}
	}

	const formatDuration = (seconds: number) => {
		const minutes = Math.floor(seconds / 60)
		return `${minutes} min`
	}

	const formatDate = (dateString: string) => {
		return new Date(dateString).toLocaleDateString('en-US', {
			year: 'numeric',
			month: 'long',
			day: 'numeric'
		})
	}

	if (loading) {
		return (
			<div className="flex items-center justify-center min-h-screen">
				<div className="text-center">
					<Loader2 className="h-12 w-12 animate-spin text-primary mx-auto mb-4" />
					<p className="text-muted-foreground">Loading your medical history...</p>
				</div>
			</div>
		)
	}

	return (
		<div className="container mx-auto px-4 py-8 max-w-7xl">
			{/* Header */}
			<div className="mb-8">
				<h1 className="text-4xl font-bold mb-2">Medical History</h1>
				<p className="text-muted-foreground text-lg">
					Your complete health timeline with AI-powered insights
				</p>
			</div>

			{error && (
				<div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
					<AlertCircle className="h-5 w-5 text-red-600 mt-0.5" />
					<p className="text-red-800">{error}</p>
				</div>
			)}

			{/* Stats Overview */}
			<div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
				<Card>
					<CardContent className="pt-6">
						<div className="flex items-center justify-between">
							<div>
								<p className="text-sm text-muted-foreground">Total Consultations</p>
								<p className="text-3xl font-bold">{records.length}</p>
							</div>
							<Activity className="h-8 w-8 text-primary opacity-50" />
						</div>
					</CardContent>
				</Card>

				<Card>
					<CardContent className="pt-6">
						<div className="flex items-center justify-between">
							<div>
								<p className="text-sm text-muted-foreground">Unique Symptoms</p>
								<p className="text-3xl font-bold">
									{new Set(records.flatMap(r => r.symptoms)).size}
								</p>
							</div>
							<FileText className="h-8 w-8 text-primary opacity-50" />
						</div>
					</CardContent>
				</Card>

				<Card>
					<CardContent className="pt-6">
						<div className="flex items-center justify-between">
							<div>
								<p className="text-sm text-muted-foreground">Specialists Recommended</p>
								<p className="text-3xl font-bold">
									{new Set(records.map(r => r.specialistType).filter(Boolean)).size}
								</p>
							</div>
							<TrendingUp className="h-8 w-8 text-primary opacity-50" />
						</div>
					</CardContent>
				</Card>

				<Card>
					<CardContent className="pt-6">
						<div className="flex items-center justify-between">
							<div>
								<p className="text-sm text-muted-foreground">Active Predictions</p>
								<p className="text-3xl font-bold">{predictions.length}</p>
							</div>
							<Brain className="h-8 w-8 text-primary opacity-50" />
						</div>
					</CardContent>
				</Card>
			</div>

			{/* AI Predictions Section */}
			<Card className="mb-8 border-2 border-primary/20">
				<CardHeader>
					<div className="flex items-center justify-between">
						<div className="flex items-center gap-3">
							<Brain className="h-6 w-6 text-primary" />
							<div>
								<CardTitle>AI Health Predictions</CardTitle>
								<p className="text-sm text-muted-foreground mt-1">
									Based on your medical history patterns
								</p>
							</div>
						</div>
						<Button
							onClick={analyzeForPredictions}
							disabled={analyzing || records.length === 0}
							size="lg"
						>
							{analyzing ? (
								<>
									<Loader2 className="mr-2 h-4 w-4 animate-spin" />
									Analyzing...
								</>
							) : (
								<>
									<Brain className="mr-2 h-4 w-4" />
									{predictions.length > 0 ? "Refresh Analysis" : "Analyze History"}
								</>
							)}
						</Button>
					</div>
				</CardHeader>

				{predictions.length > 0 && (
					<CardContent>
						<div className="space-y-4">
							{predictions.map((prediction, index) => (
								<div
									key={index}
									className={`p-6 rounded-lg border-2 ${getRiskColor(prediction.riskLevel)}`}
								>
									<div className="flex items-start justify-between mb-4">
										<div>
											<h3 className="text-xl font-semibold mb-1">
												{prediction.condition}
											</h3>
											<div className="flex items-center gap-4 text-sm">
                        <span className="font-medium">
                          Risk: {prediction.riskLevel}
                        </span>
												<span>
                          Probability: {prediction.probability}%
                        </span>
												<span>
                          Timeframe: {prediction.timeframe}
                        </span>
											</div>
										</div>
										<div className="text-right">
											<div className="text-3xl font-bold">
												{prediction.probability}%
											</div>
										</div>
									</div>

									<div className="mb-4">
										<h4 className="font-semibold mb-2 flex items-center gap-2">
											<Info className="h-4 w-4" />
											Based On:
										</h4>
										<ul className="list-disc list-inside space-y-1 text-sm">
											{prediction.basedOn.map((item, i) => (
												<li key={i}>{item}</li>
											))}
										</ul>
									</div>

									<div>
										<h4 className="font-semibold mb-2 flex items-center gap-2">
											<AlertTriangle className="h-4 w-4" />
											Recommendations:
										</h4>
										<ul className="list-disc list-inside space-y-1 text-sm">
											{prediction.recommendations.map((rec, i) => (
												<li key={i}>{rec}</li>
											))}
										</ul>
									</div>
								</div>
							))}
						</div>
					</CardContent>
				)}

				{predictions.length === 0 && !analyzing && records.length > 0 && (
					<CardContent>
						<div className="text-center py-8 text-muted-foreground">
							<Brain className="h-12 w-12 mx-auto mb-4 opacity-50" />
							<p>Click &#34;Analyze History&#34; to generate AI predictions</p>
						</div>
					</CardContent>
				)}

				{records.length === 0 && (
					<CardContent>
						<div className="text-center py-8 text-muted-foreground">
							<FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
							<p>No medical history available for analysis</p>
							<p className="text-sm mt-2">Start a consultation to build your health profile</p>
						</div>
					</CardContent>
				)}
			</Card>

			{/* Medical Records Timeline */}
			<div className="space-y-4">
				<h2 className="text-2xl font-bold mb-4">Consultation History</h2>

				{records.length === 0 ? (
					<Card>
						<CardContent className="py-12">
							<div className="text-center text-muted-foreground">
								<Calendar className="h-16 w-16 mx-auto mb-4 opacity-50" />
								<p className="text-lg">No medical records yet</p>
								<p className="text-sm mt-2">Your consultation history will appear here</p>
							</div>
						</CardContent>
					</Card>
				) : (
					records.map((record) => (
						<Card key={record._id} className="overflow-hidden">
							<CardHeader
								className="cursor-pointer hover:bg-muted/50 transition-colors"
								onClick={() => setExpandedRecord(
									expandedRecord === record._id ? null : record._id
								)}
							>
								<div className="flex items-start justify-between">
									<div className="flex-1">
										<div className="flex items-center gap-3 mb-2">
											<Calendar className="h-5 w-5 text-muted-foreground" />
											<span className="font-semibold text-lg">
                        {formatDate(record.callDate)}
                      </span>
											<span className={`text-sm font-medium ${getUrgencyColor(record.urgencyLevel)}`}>
                        {record.urgencyLevel}
                      </span>
										</div>

										<div className="flex items-center gap-4 text-sm text-muted-foreground">
											<div className="flex items-center gap-1">
												<Clock className="h-4 w-4" />
												{formatDuration(record.callDuration)}
											</div>
											{record.specialistType && (
												<div>Specialist: {record.specialistType}</div>
											)}
											<div>{record.symptoms.length} symptoms reported</div>
										</div>
									</div>

									<Button variant="ghost" size="sm">
										{expandedRecord === record._id ? (
											<ChevronUp className="h-5 w-5" />
										) : (
											<ChevronDown className="h-5 w-5" />
										)}
									</Button>
								</div>
							</CardHeader>

							{expandedRecord === record._id && (
								<CardContent className="border-t pt-6">
									<div className="space-y-6">
										{/* Symptoms */}
										<div>
											<h4 className="font-semibold mb-2 flex items-center gap-2">
												<AlertCircle className="h-4 w-4" />
												Symptoms
											</h4>
											<div className="flex flex-wrap gap-2">
												{record.symptoms.map((symptom, i) => (
													<span
														key={i}
														className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm"
													>
                            {symptom}
                          </span>
												))}
											</div>
										</div>

										{/* Diagnosis */}
										{record.diagnosis && (
											<div>
												<h4 className="font-semibold mb-2">Diagnosis</h4>
												<p className="text-muted-foreground">{record.diagnosis}</p>
											</div>
										)}

										{/* Recommendations */}
										{record.recommendations.length > 0 && (
											<div>
												<h4 className="font-semibold mb-2">Recommendations</h4>
												<ul className="list-disc list-inside space-y-1 text-muted-foreground">
													{record.recommendations.map((rec, i) => (
														<li key={i}>{rec}</li>
													))}
												</ul>
											</div>
										)}

										{/* Additional Notes */}
										{record.additionalNotes && (
											<div>
												<h4 className="font-semibold mb-2">Additional Notes</h4>
												<p className="text-muted-foreground">{record.additionalNotes}</p>
											</div>
										)}

									</div>
								</CardContent>
							)}
						</Card>
					))
				)}
			</div>
		</div>
	)
}