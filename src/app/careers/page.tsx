"use client"

import { useEffect, useState } from "react"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import Header from "@/components/Header"
import { Footer } from "@/components/Footer"
import Link from "next/link"

interface Job {
    id: number
    documentId: string
    title: string
    slug: string
    description: string
    location: string
    category: string
    deadline: string
    salary_range: string
    additional_requirement: string
    responsibility: string
    job_status: string
}

interface ApiResponse {
    data: Job[]
    meta: {
        pagination: {
            page: number
            pageSize: number
            pageCount: number
            total: number
        }
    }
}

export default function CareersPage() {
    const [jobs, setJobs] = useState<Job[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        const fetchJobs = async () => {
            try {
                const response = await fetch(`${process.env.NEXT_PUBLIC_STRAPI_API_URL}/api/jobs`)
                if (!response.ok) {
                    throw new Error("Failed to fetch jobs")
                }
                const data: ApiResponse = await response.json()
                setJobs(data.data.filter((job) => job.job_status === "active"))
            } catch (err) {
                setError(err instanceof Error ? err.message : "An error occurred")
            } finally {
                setLoading(false)
            }
        }

        fetchJobs()
    }, [])

    // Extract department from title or use a default category
    const getDepartment = (title: string) => {
        if (
            title.toLowerCase().includes("qa") ||
            title.toLowerCase().includes("developer") ||
            title.toLowerCase().includes("devops")
        ) {
            return "TECH"
        }
        if (title.toLowerCase().includes("market") || title.toLowerCase().includes("business")) {
            return "OPERATIONS"
        }
        if (title.toLowerCase().includes("marketing") || title.toLowerCase().includes("communications")) {
            return "MARKETING"
        }
        return "GENERAL"
    }


    

    return (
        <>
            <Header />


            <div className="min-h-screen bg-gray-50 py-12 mt-12 px-4 sm:px-6 lg:px-8">
                <div className="max-w-5xl mx-auto">
                    {/* Header */}
                    <div className="text-center mb-12">
                        <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Career Opportunities</h1>
                        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                            Join Agrigate in revolutionizing agriculture and helping farmers succeed
                        </p>
                    </div>

                    {/* Jobs List */}
                    <div className="space-y-4">
                        {jobs.length === 0 ? (
                            <div className="text-center py-12 text-gray-600">
                                No open positions at the moment. Please check back later.
                            </div>
                        ) : (
                            jobs.map((job) => (
                                <div
                                    key={job.id}
                                    className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow duration-200"
                                >
                                    <div className="flex items-center justify-between gap-4 flex-wrap">
                                        <div className="flex-1 min-w-0">
                                            <div className="mb-2">
                                                {/* <span className="inline-block text-xs font-semibold text-green-600 bg-green-50 px-3 py-1 rounded-full uppercase tracking-wide">
                                                    {getDepartment(job.title)}
                                                </span> */}
                                            </div>
                                            <h2 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-1">{job.title}</h2>
                                            <div className="flex items-center gap-3 text-sm text-gray-600">
                                                <span>{job.location}</span>
                                                {/* {job.salary_range && (
                                                    <>
                                                        <span>•</span>
                                                        <span>BDT {job.salary_range}</span>
                                                    </>
                                                )} */}
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-4">
                                            <span className="text-sm font-semibold text-green-600 uppercase tracking-wide whitespace-nowrap">
                                                {job.category}
                                            </span>
                                            <Link href={`/careers/${job.slug}`} passHref>
                                                <Button
                                                    className="bg-black hover:bg-gray-800 text-white rounded-full px-6 py-2 font-medium"
                                                   
                                                >
                                                    See Details
                                                    <ArrowRight className="ml-2 h-4 w-4" />
                                                </Button>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>

                    {/* Career Video Section */}
                    <div className="mt-16 sm:mt-20">
                        <div className="text-center mb-8">
                            <span className="inline-block text-xs sm:text-sm font-semibold tracking-wide text-green-700 uppercase bg-green-100 px-3.5 py-1 rounded-full mb-3">
                                Life at Agrigate
                            </span>
                            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
                                Working at Agrigate
                            </h2>
                            <p className="mt-2 text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
                                Discover our culture, meet our team, and see how we are building the future of agriculture in Bangladesh.
                            </p>
                        </div>

                        <div className="max-w-4xl mx-auto overflow-hidden rounded-2xl shadow-xl border border-gray-200 bg-black aspect-video relative">
                            <iframe
                                src="https://www.youtube-nocookie.com/embed/2bT0sPfijDI?rel=0"
                                title="Working at Agrigate"
                                className="absolute inset-0 h-full w-full border-0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                allowFullScreen
                            />
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </>
    )
}
