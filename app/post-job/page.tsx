"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { 
  Loader2, 
  Link as LinkIcon, 
  FileText, 
  CheckCircle2, 
  AlertCircle,
  Sparkles,
  Building2,
  MapPin,
  DollarSign,
  Briefcase,
  Globe,
  Mail,
  User
} from "lucide-react";
import Navbar from "../components/Navbar";

interface ScrapedData {
  title: string;
  company: string;
  location: string;
  description: string;
  requirements: string[];
  skills: string[];
  job_type: string;
  is_remote: boolean;
}

export default function PostJobPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<"auto" | "manual">("auto");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isScraping, setIsScraping] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [error, setError] = useState("");
  
  // Auto-scrape form
  const [jobUrl, setJobUrl] = useState("");
  const [scrapedData, setScrapedData] = useState<ScrapedData | null>(null);
  
  // Manual form + submitter info
  const [formData, setFormData] = useState({
    title: "",
    company: "",
    location: "",
    description: "",
    requirements: "",
    skills: "",
    salary: "",
    link: "",
    job_type: "full_time",
    is_remote: false,
    submitter_email: "",
    submitter_name: "",
    submitter_type: "recruiter",
  });

  const handleScrape = async () => {
    if (!jobUrl) {
      setError("Please enter a job URL");
      return;
    }
    
    setIsScraping(true);
    setError("");
    
    try {
      const response = await fetch("/api/jobs/scrape", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: jobUrl }),
      });
      
      const data = await response.json();
      
      if (data.success && data.data) {
        setScrapedData(data.data);
        setFormData(prev => ({
          ...prev,
          title: data.data.title || "",
          company: data.data.company || "",
          location: data.data.location || "",
          description: data.data.description || "",
          requirements: data.data.requirements?.join("\n") || "",
          skills: data.data.skills?.join(", ") || "",
          job_type: data.data.job_type || "full_time",
          is_remote: data.data.is_remote || false,
          link: jobUrl,
        }));
      } else {
        setError(data.error || "Could not extract job details");
      }
    } catch (err) {
      setError("Failed to scrape job details. Please try manual entry.");
    } finally {
      setIsScraping(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");
    
    try {
      const payload = {
        ...formData,
        requirements: formData.requirements.split("\n").filter(r => r.trim()),
        skills: formData.skills.split(",").map(s => s.trim()).filter(s => s),
        submission_method: activeTab,
        source_url: activeTab === "auto" ? jobUrl : null,
      };
      
      const response = await fetch("/api/jobs/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      
      const data = await response.json();
      
      if (response.ok) {
        setSubmitSuccess(true);
      } else {
        setError(data.error || "Failed to submit job");
      }
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitSuccess) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        
        <div className="max-w-2xl mx-auto px-4 py-20 text-center">
          <CheckCircle2 className="h-16 w-16 text-primary mx-auto mb-6" />
          <h1 className="text-3xl font-bold mb-4">Job Submitted Successfully!</h1>
          <p className="text-muted-foreground mb-8">
            Thank you for submitting. Our team will review your job posting and it will go live within 24 hours.
          </p>
          <div className="flex justify-center gap-4">
            <Link
              href="/"
              className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium"
            >
              Back to Home
            </Link>
            <button
              onClick={() => window.location.reload()}
              className="px-6 py-3 border border-border rounded-lg font-medium"
            >
              Post Another Job
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Navbar */}
      <Navbar />

      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold mb-4">Post a Job</h1>
          <p className="text-muted-foreground text-lg">
            Reach 10,000+ frontend developers in India
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center mb-8">
          <div className="bg-card border border-border rounded-lg p-1 flex">
            <button
              onClick={() => setActiveTab("auto")}
              className={`px-6 py-3 rounded-md font-medium transition-all flex items-center gap-2 ${
                activeTab === "auto" 
                  ? "bg-primary text-primary-foreground" 
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <LinkIcon className="h-4 w-4" />
              Auto-Extract from URL
            </button>
            <button
              onClick={() => setActiveTab("manual")}
              className={`px-6 py-3 rounded-md font-medium transition-all flex items-center gap-2 ${
                activeTab === "manual" 
                  ? "bg-primary text-primary-foreground" 
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <FileText className="h-4 w-4" />
              Post Manually
            </button>
          </div>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-destructive/10 border border-destructive/20 rounded-lg flex items-center gap-3">
            <AlertCircle className="h-5 w-5 text-destructive" />
            <p className="text-destructive">{error}</p>
          </div>
        )}

        <div className="bg-card border border-border rounded-xl p-8">
          {activeTab === "auto" ? (
            <div className="space-y-6">
              <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
                <div className="flex items-center gap-2 text-primary mb-2">
                  <Sparkles className="h-4 w-4" />
                  <span className="font-medium">AI-Powered Extraction</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  Paste your job posting URL and we&apos;ll automatically extract all the details. Works with Greenhouse, Lever, and most career pages.
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Job Posting URL</label>
                <div className="flex gap-3">
                  <input
                    type="url"
                    value={jobUrl}
                    onChange={(e) => setJobUrl(e.target.value)}
                    placeholder="https://boards.greenhouse.io/company/jobs/123"
                    className="flex-1 h-12 px-4 bg-background border border-border rounded-lg"
                  />
                  <button
                    onClick={handleScrape}
                    disabled={isScraping}
                    className="px-6 h-12 bg-primary text-primary-foreground rounded-lg font-medium disabled:opacity-50"
                  >
                    {isScraping ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Extracting...
                      </>
                    ) : (
                      "Extract Details"
                    )}
                  </button>
                </div>
              </div>

              {scrapedData && (
                <div className="border border-border rounded-lg p-6 space-y-4">
                  <h3 className="font-medium">Preview & Edit</h3>
                  <p className="text-sm text-muted-foreground">Review and edit the extracted information before submitting.</p>
                </div>
              )}
            </div>
          ) : null}

          <form onSubmit={handleSubmit} className="space-y-6 mt-6">
            {/* Job Details */}
            <div className="space-y-4">
              <h3 className="font-medium flex items-center gap-2">
                <Briefcase className="h-4 w-4 text-primary" />
                Job Details
              </h3>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium mb-2">Job Title *</label>
                  <input
                    required
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="Senior Frontend Engineer"
                    className="w-full h-12 px-4 bg-background border border-border rounded-lg"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Company *</label>
                  <div className="relative">
                    <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <input
                      required
                      type="text"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      placeholder="Company Name"
                      className="w-full h-12 pl-12 pr-4 bg-background border border-border rounded-lg"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Location *</label>
                  <div className="relative">
                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <input
                      required
                      type="text"
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      placeholder="Bangalore / Remote"
                      className="w-full h-12 pl-12 pr-4 bg-background border border-border rounded-lg"
                    />
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Job Type</label>
                  <select
                    value={formData.job_type}
                    onChange={(e) => setFormData({ ...formData, job_type: e.target.value })}
                    className="w-full h-12 px-4 bg-background border border-border rounded-lg"
                  >
                    <option value="full_time">Full-time</option>
                    <option value="contract">Contract</option>
                    <option value="internship">Internship</option>
                    <option value="part_time">Part-time</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Salary Range (Optional)</label>
                  <div className="relative">
                    <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <input
                      type="text"
                      value={formData.salary}
                      onChange={(e) => setFormData({ ...formData, salary: e.target.value })}
                      placeholder="₹15L - ₹25L"
                      className="w-full h-12 pl-12 pr-4 bg-background border border-border rounded-lg"
                    />
                  </div>
                </div>
                
                <div className="flex items-center">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.is_remote}
                      onChange={(e) => setFormData({ ...formData, is_remote: e.target.checked })}
                      className="h-5 w-5 rounded border-border"
                    />
                    <span className="text-sm">Remote Available</span>
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Job Description *</label>
                <textarea
                  required
                  rows={5}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Describe the role, responsibilities, and what you're looking for..."
                  className="w-full px-4 py-3 bg-background border border-border rounded-lg resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Requirements (one per line)</label>
                <textarea
                  rows={4}
                  value={formData.requirements}
                  onChange={(e) => setFormData({ ...formData, requirements: e.target.value })}
                  placeholder="• 3+ years React experience&#10;• Strong TypeScript skills&#10;• Experience with modern frontend tools"
                  className="w-full px-4 py-3 bg-background border border-border rounded-lg resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Skills (comma separated)</label>
                <input
                  type="text"
                  value={formData.skills}
                  onChange={(e) => setFormData({ ...formData, skills: e.target.value })}
                  placeholder="React, TypeScript, JavaScript, CSS"
                  className="w-full h-12 px-4 bg-background border border-border rounded-lg"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Application Link *</label>
                <div className="relative">
                  <Globe className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <input
                    required
                    type="url"
                    value={formData.link}
                    onChange={(e) => setFormData({ ...formData, link: e.target.value })}
                    placeholder="https://company.com/careers/job-id"
                    className="w-full h-12 pl-12 pr-4 bg-background border border-border rounded-lg"
                  />
                </div>
              </div>
            </div>

            {/* Your Information */}
            <div className="space-y-4 pt-6 border-t border-border">
              <h3 className="font-medium flex items-center gap-2">
                <User className="h-4 w-4 text-primary" />
                Your Information
              </h3>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Your Email *</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <input
                      required
                      type="email"
                      value={formData.submitter_email}
                      onChange={(e) => setFormData({ ...formData, submitter_email: e.target.value })}
                      placeholder="you@company.com"
                      className="w-full h-12 pl-12 pr-4 bg-background border border-border rounded-lg"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Your Name</label>
                  <input
                    type="text"
                    value={formData.submitter_name}
                    onChange={(e) => setFormData({ ...formData, submitter_name: e.target.value })}
                    placeholder="John Doe"
                    className="w-full h-12 px-4 bg-background border border-border rounded-lg"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">I am a... *</label>
                <div className="flex gap-4">
                  {['recruiter', 'company', 'user'].map((type) => (
                    <label key={type} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="submitter_type"
                        value={type}
                        checked={formData.submitter_type === type}
                        onChange={(e) => setFormData({ ...formData, submitter_type: e.target.value })}
                        className="h-4 w-4"
                      />
                      <span className="capitalize">{type}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            {/* Submit */}
            <div className="pt-6 border-t border-border space-y-4">
              <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Free Posting</p>
                    <p className="text-sm text-muted-foreground">Standard listing, 7-day visibility</p>
                  </div>
                  <span className="text-2xl font-bold text-primary">Free</span>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full h-14 bg-primary text-primary-foreground rounded-xl font-semibold text-lg disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  "Submit Job for Review"
                )}
              </button>

              <p className="text-center text-sm text-muted-foreground">
                By submitting, you agree to our{" "}
                <Link href="#" className="text-primary hover:underline">Terms</Link>
                {" "}and{" "}
                <Link href="#" className="text-primary hover:underline">Privacy Policy</Link>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
