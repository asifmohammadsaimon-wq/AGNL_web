"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { ArrowLeft, MapPin, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import Header from "@/components/Header"
import { Footer } from "@/components/Footer"
import { BlocksRenderer } from "@strapi/blocks-react-renderer"

interface Job {
    id: number
    documentId: string
    title: string
    slug: string
    description: any
    location: string
    category: string
    deadline: string
    salary_range: string
    additional_requirement: any
    responsibility: any
    job_status: string
}

interface ApiResponse {
    data: Job[]
}

export default function JobDetailsPage() {
    const params = useParams()
    const router = useRouter()
    const [job, setJob] = useState<Job | null>(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    // Helper to ensure BlocksRenderer always gets an array
    const toArray = (data: any) => {
        if (!data) return []
        return Array.isArray(data) ? data : [data]
    }

    useEffect(() => {
        const fetchJob = async () => {
            try {
                const response = await fetch(`${process.env.NEXT_PUBLIC_STRAPI_API_URL}/api/jobs`)
                if (!response.ok) {
                    throw new Error("Failed to fetch job details")
                }
                const data: ApiResponse = await response.json()
                const foundJob = data.data.find((j) => j.slug === params.slug)

                if (!foundJob) {
                    throw new Error("Job not found")
                }

                setJob(foundJob)
            } catch (err) {
                setError(err instanceof Error ? err.message : "An error occurred")
            } finally {
                setLoading(false)
            }
        }

        fetchJob()
    }, [params.slug])

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-lg text-gray-600">Loading job details...</div>
            </div>
        )
    }

    if (error || !job) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="text-lg text-red-600 mb-4">{error || "Job not found"}</div>
                    <Button onClick={() => router.push("/careers")}>Back to Careers</Button>
                </div>
            </div>
        )
    }

    return (
        <>
            <Header />
            <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 mt-8">
                <div className="max-w-6xl mx-auto">
                    {/* Back Button */}
                    <Button variant="ghost" onClick={() => router.push("/careers")} className="mb-6 -ml-2">
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Back to Careers
                    </Button>

                    {/* Job Header */}
                    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 mb-6">
                        <div className="flex justify-between">
                            <div>
                                <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">{job.title}</h1>

                                <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-6">
                                    <div className="flex items-center gap-2">
                                        <MapPin className="h-4 w-4" />
                                        <span>{job.location}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Calendar className="h-4 w-4" />
                                        <span>{job.category}</span>
                                    </div>
                                    {/* {job.salary_range && (
                                        <div className="flex items-center gap-2">
                                            <span>BDT {job.salary_range}</span>
                                        </div>
                                    )} */}
                                </div>
                            </div>
                            <div>
                                <Button
                                    onClick={() => router.push(`/careers/${job.slug}/apply`)}
                                    className="bg-green-600 hover:bg-green-700 text-white px-6 py-2"
                                >
                                    Apply Now
                                </Button>
                            </div>
                        </div>
                    </div>

                    {/* Job Description */}
                    {job.description && (
                        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 mb-6">
                            <h2 className="text-2xl font-bold text-gray-900 mb-4">Job Description</h2>
                            <div className="prose prose-sm max-w-none text-gray-700">
                                <BlocksRenderer content={toArray(job.description)} />
                            </div>
                        </div>
                    )}

                    {/* Responsibilities */}
                    {job.responsibility && (
                        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 mb-6">
                            <h2 className="text-2xl font-bold text-gray-900 mb-4">Responsibilities</h2>
                            <div className="prose prose-sm max-w-none text-gray-700">
                                <BlocksRenderer content={toArray(job.responsibility)} />
                            </div>
                        </div>
                    )}

                    {/* Additional Requirements */}
                    {job.additional_requirement && (
                        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 mb-6">
                            <h2 className="text-2xl font-bold text-gray-900 mb-4">Additional Requirements</h2>
                            <div className="prose prose-sm max-w-none text-gray-700">
                                <BlocksRenderer content={toArray(job.additional_requirement)} />
                            </div>
                        </div>
                    )}

                    {/* Application Deadline */}
                    
                </div>
            </div>
            <Footer />
        </>
    )
}
