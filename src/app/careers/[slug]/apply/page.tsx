"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import Header from "@/components/Header"
import { Footer } from "@/components/Footer"
import { toast } from "react-toastify"

interface Job {
    id: number
    documentId: string
    title: string
    slug: string

}

interface ApiResponse {
    data: Job[]
}

export default function JobApplicationPage() {
    const params = useParams()
    const router = useRouter()
    const [job, setJob] = useState<Job | null>(null)
    const [loading, setLoading] = useState(true)
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        coverLetter: "",
        cv: null as File | null,
        current_salary: "",
        expected_salary: "",
    })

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
                console.error(err)
            } finally {
                setLoading(false)
            }
        }

        fetchJob()
    }, [params.slug])

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            if (!formData.cv) {
                toast.error("Please upload a CV file.");
                return;
            }

            // Step 1: Upload the CV to Strapi
            const uploadForm = new FormData();
            uploadForm.append("files", formData.cv as File);

            const uploadRes = await fetch(`${process.env.NEXT_PUBLIC_STRAPI_API_URL}/api/upload`, {
                method: "POST",
                body: uploadForm, // Browser handles Content-Type
            });

            if (!uploadRes.ok) {
                throw new Error("File upload failed");
            }

            const uploadedFiles = await uploadRes.json();
            const fileId = uploadedFiles[0]?.id;

            if (!fileId) {
                throw new Error("Failed to get uploaded file ID");
            }

            // Step 2: Create the application entry
            const applicationBody = {
                data: {
                    name: formData.name,
                    email: formData.email,
                    current_salary: formData.current_salary,
                    expected_salary: formData.expected_salary,
                    cover: formData.coverLetter,
                    //@ts-ignore
                    job: parseInt(job?.id),
                    cv: fileId, // Attach uploaded file ID
                },
            };

            const applicationRes = await fetch(`${process.env.NEXT_PUBLIC_STRAPI_API_URL}/api/applications`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(applicationBody),
            });

            if (!applicationRes.ok) {
                throw new Error("Application submission failed");
            }

            const applicationData = await applicationRes.json();
            console.log("Application submitted:", applicationData);
            toast.success("Application submitted successfully!");
            router.push(`/careers/${params.slug}`);

            // Optionally reset the form
            setFormData({
                name: "",
                email: "",
                coverLetter: "",
                current_salary: "",
                expected_salary: "",
                cv: null,
            });
        } catch (err) {
            console.error(err);
            alert("Error submitting application. Check console for details.");
        }
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setFormData({ ...formData, cv: e.target.files[0] })
        }
    }

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-lg text-gray-600">Loading...</div>
            </div>
        )
    }

    if (!job) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="text-lg text-red-600 mb-4">Job not found</div>
                    <Button onClick={() => router.push("/careers")}>Back to Careers</Button>
                </div>
            </div>
        )
    }

    return (
        <>
            <Header />
            <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 mt-10">
                <div className="max-w-3xl mx-auto">
                    {/* Back Button */}
                    <Button variant="ghost" onClick={() => router.push(`/careers/${params.slug}`)} className="mb-6 -ml-2">
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Back to Job Details
                    </Button>

                    {/* Application Form */}
                    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
                        <h1 className="text-2xl font-bold text-gray-900 mb-2">
                            You are applying for <span className="text-gray-600">{job.title}</span>
                        </h1>

                        <form onSubmit={handleSubmit} className="mt-8 space-y-6">
                            {/* Name Field */}
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                                    Name<span className="text-red-600">*</span>
                                </label>
                                <input
                                    type="text"
                                    id="name"
                                    required
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    placeholder="Enter Name"
                                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-600 focus:border-transparent outline-none"
                                />
                            </div>

                            {/* Email Field */}
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                                    Email<span className="text-red-600">*</span>
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    required
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    placeholder="Enter Email"
                                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-600 focus:border-transparent outline-none"
                                />
                            </div>

                            {/* Cover Letter Field */}
                            <div>
                                <label htmlFor="coverLetter" className="block text-sm font-medium text-gray-700 mb-2">
                                    Cover Letter<span className="text-red-600">*</span>
                                </label>
                                <textarea
                                    id="coverLetter"

                                    value={formData.coverLetter}
                                    onChange={(e) => setFormData({ ...formData, coverLetter: e.target.value })}
                                    placeholder="Write your cover letter here..."
                                    rows={8}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-600 focus:border-transparent outline-none resize-y"
                                />
                            </div>

                            {/* CV Upload Field */}
                            <div>
                                <label htmlFor="cv" className="block text-sm font-medium text-gray-700 mb-2">
                                    CV<span className="text-red-600">*</span>
                                </label>
                                <input
                                    type="file"
                                    id="cv"
                                    required
                                    onChange={handleFileChange}
                                    accept=".pdf,.doc,.docx"
                                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-600 focus:border-transparent outline-none file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-gray-100 file:text-gray-700 hover:file:bg-gray-200"
                                />
                                <p className="mt-2 text-xs text-gray-500">Accepted formats: PDF, DOC, DOCX</p>
                            </div>
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                                    Current Salary<span className="text-red-600">*</span>
                                </label>
                                <input
                                    type="text"
                                    id="current_salary"

                                    value={formData.current_salary}
                                    onChange={(e) => setFormData({ ...formData, current_salary: e.target.value })}
                                    placeholder="Enter Name"
                                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-600 focus:border-transparent outline-none"
                                />
                            </div>
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                                    Expected Salary<span className="text-red-600">*</span>
                                </label>
                                <input
                                    type="text"
                                    id="expected_salary"
                                    required
                                    value={formData.expected_salary}
                                    onChange={(e) => setFormData({ ...formData, expected_salary: e.target.value })}
                                    placeholder="Enter Name"
                                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-600 focus:border-transparent outline-none"
                                />
                            </div>



                            {/* Action Buttons */}
                            <div className="flex justify-end gap-4 pt-4">
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => router.push(`/careers/${params.slug}`)}
                                    className="px-6 py-2 border-red-600 text-red-600 hover:bg-red-50"
                                >
                                    Cancel
                                </Button>
                                <Button type="submit" className="bg-green-600 hover:bg-green-700 text-white px-6 py-2">
                                    Apply Now
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
            <Footer />
        </>
    )
}
