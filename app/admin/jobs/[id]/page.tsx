import { createClient } from "@/lib/supabase/server";
import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import {
    ChevronLeft,
    Building2,
    MapPin,
    Calendar,
    Mail,
    Link as LinkIcon,
    ExternalLink,
    Check,
    X,
    AlertCircle
} from "lucide-react";
import Navbar from "@/app/components/Navbar";

interface Props {
    params: Promise<{ id: string }>;
}

export default async function AdminJobDetailsPage({ params }: Props) {
    const { id } = await params;
    const supabase = await createClient();

    // Check authentication
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
        redirect("/admin/login");
    }

    // Fetch job details
    const { data: job, error } = await supabase
        .from("jobs")
        .select("*")
        .eq("id", id)
        .single();

    if (error || !job) {
        notFound();
    }

    return (
        <div className="min-h-screen bg-background pb-20">
            <Navbar />

            <div className="max-w-4xl mx-auto px-4 py-8">
                <Link
                    href="/admin/dashboard"
                    className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8 transition-colors"
                >
                    <ChevronLeft className="h-4 w-4" />
                    Back to Dashboard
                </Link>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Main Content */}
                    <div className="md:col-span-2 space-y-8">
                        <div className="bg-card border border-border rounded-2xl p-8 shadow-sm">
                            <div className="flex items-start gap-6 mb-8">
                                <div className="w-16 h-16 rounded-2xl bg-secondary flex items-center justify-center text-2xl font-bold">
                                    {job.company.charAt(0)}
                                </div>
                                <div>
                                    <h1 className="text-3xl font-bold text-foreground mb-2">{job.title}</h1>
                                    <div className="flex flex-wrap items-center gap-4 text-muted-foreground">
                                        <span className="flex items-center gap-1.5">
                                            <Building2 className="h-4 w-4" />
                                            {job.company}
                                        </span>
                                        <span className="flex items-center gap-1.5">
                                            <MapPin className="h-4 w-4" />
                                            {job.location}
                                        </span>
                                        <span className="px-2 py-0.5 bg-secondary rounded text-xs font-medium">
                                            {job.job_type === 'full_time' ? 'Full Time' : job.job_type}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div className="prose prose-slate dark:prose-invert max-w-none">
                                <h3 className="text-lg font-semibold mb-3">About the Role</h3>
                                <div className="text-muted-foreground whitespace-pre-wrap leading-relaxed">
                                    {job.about_role || job.description}
                                </div>

                                <h3 className="text-lg font-semibold mt-8 mb-3">Requirements</h3>
                                <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                                    {job.requirements?.map((req: string, i: number) => (
                                        <li key={i}>{req}</li>
                                    )) || <li>No specific requirements provided</li>}
                                </ul>

                                <h3 className="text-lg font-semibold mt-8 mb-3">Responsibilities</h3>
                                <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                                    {job.responsibilities?.map((res: string, i: number) => (
                                        <li key={i}>{res}</li>
                                    )) || <li>No specific responsibilities provided</li>}
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        {/* Action Card */}
                        <div className="bg-card border border-border rounded-2xl p-6 shadow-sm sticky top-24">
                            <h3 className="font-semibold mb-4">Review Action</h3>

                            <div className="space-y-3">
                                <form action={async (formData) => {
                                    "use server";
                                    const supabase = await createClient();
                                    const notes = formData.get("notes") as string;
                                    const { error } = await supabase
                                        .from("jobs")
                                        .update({
                                            status: "published",
                                            published_at: new Date().toISOString(),
                                            review_notes: notes
                                        })
                                        .eq("id", id);

                                    if (!error) redirect("/admin/dashboard");
                                }}>
                                    <textarea
                                        name="notes"
                                        placeholder="Add review notes..."
                                        className="w-full rounded-xl border border-border bg-background p-3 text-sm focus:ring-2 focus:ring-primary/20 transition-all mb-4"
                                        rows={4}
                                    />
                                    <button
                                        type="submit"
                                        className="w-full bg-primary text-primary-foreground h-11 rounded-xl font-medium flex items-center justify-center gap-2 hover:bg-primary/90 transition-colors mb-3"
                                    >
                                        <Check className="h-4 w-4" />
                                        Approve & Publish
                                    </button>
                                </form>

                                <form action={async (formData) => {
                                    "use server";
                                    const supabase = await createClient();
                                    const notes = formData.get("notes") as string;
                                    const { error } = await supabase
                                        .from("jobs")
                                        .update({
                                            status: "rejected",
                                            review_notes: notes
                                        })
                                        .eq("id", id);

                                    if (!error) redirect("/admin/dashboard");
                                }}>
                                    <button
                                        type="submit"
                                        className="w-full bg-secondary text-foreground h-11 rounded-xl font-medium flex items-center justify-center gap-2 hover:bg-secondary/80 transition-colors"
                                    >
                                        <X className="h-4 w-4" />
                                        Reject Submission
                                    </button>
                                </form>
                            </div>

                            <div className="mt-6 pt-6 border-t border-border space-y-4">
                                <div className="flex items-center justify-between text-xs text-muted-foreground">
                                    <span className="flex items-center gap-1">
                                        <Calendar className="h-3 w-3" />
                                        Submitted
                                    </span>
                                    <span>{new Date(job.submitted_at || job.posted_at).toLocaleDateString()}</span>
                                </div>
                                <div className="flex items-center justify-between text-xs text-muted-foreground cursor-help" title={job.submitter_email}>
                                    <span className="flex items-center gap-1">
                                        <Mail className="h-3 w-3" />
                                        Submitter
                                    </span>
                                    <span className="truncate max-w-[120px]">{job.submitter_name || job.submitter_email || 'Unknown'}</span>
                                </div>
                                <div className="pt-2">
                                    <Link
                                        href={job.link}
                                        target="_blank"
                                        className="text-xs text-primary hover:underline flex items-center gap-1"
                                    >
                                        <ExternalLink className="h-3 w-3" />
                                        Visit Original Link
                                    </Link>
                                </div>
                            </div>
                        </div>

                        {/* Warning for unauthenticated submission */}
                        {!job.submitter_email && (
                            <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-xl p-4 flex gap-3">
                                <AlertCircle className="h-5 w-5 text-yellow-600 shrink-0" />
                                <p className="text-xs text-yellow-700 leading-relaxed">
                                    This job was submitted without a verified email address. Please verify authenticity before publishing.
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
