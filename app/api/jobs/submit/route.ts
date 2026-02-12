import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

// Initialize Supabase with service role for admin operations
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://placeholder.supabase.co";
const supabaseServiceKey = process.env.SUPABASE_SERVICE_KEY || "placeholder-key";

const supabase = createClient(supabaseUrl, supabaseServiceKey);

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate required fields
    const requiredFields = ['title', 'company', 'location', 'description', 'link', 'submitter_email'];
    for (const field of requiredFields) {
      if (!body[field]) {
        return NextResponse.json(
          { error: `Missing required field: ${field}` },
          { status: 400 }
        );
      }
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(body.submitter_email)) {
      return NextResponse.json(
        { error: "Invalid email format" },
        { status: 400 }
      );
    }

    // Validate URL format
    const urlRegex = /^https?:\/\/.+/;
    if (!urlRegex.test(body.link)) {
      return NextResponse.json(
        { error: "Invalid application URL format" },
        { status: 400 }
      );
    }

    // Check for duplicate (same title + company combination)
    const { data: existing } = await supabase
      .from("jobs")
      .select("id")
      .eq("title", body.title)
      .eq("company", body.company)
      .limit(1);

    if (existing && existing.length > 0) {
      return NextResponse.json(
        { error: "This job appears to already exist. Please check if it's already listed." },
        { status: 409 }
      );
    }

    // Insert job
    const { data, error } = await supabase
      .from("jobs")
      .insert([{
        title: body.title,
        company: body.company,
        location: body.location,
        description: body.description,
        requirements: body.requirements || [],
        responsibilities: body.responsibilities || [],
        skills: body.skills || [],
        link: body.link,
        salary: body.salary || null,
        job_type: body.job_type || 'full_time',
        is_remote: body.is_remote || false,
        submitter_email: body.submitter_email,
        submitter_type: body.submitter_type || 'recruiter',
        submission_method: body.submission_method || 'manual',
        source_url: body.source_url || null,
        status: 'pending',
        is_featured: body.is_featured || false,
        payment_status: body.payment_status || 'free',
        submitted_at: new Date().toISOString(),
      }])
      .select()
      .single();

    if (error) {
      console.error("Database error:", error);
      return NextResponse.json(
        { error: "Failed to submit job. Please try again." },
        { status: 500 }
      );
    }

    // Update submitter stats
    await supabase
      .from("submitters")
      .upsert({
        email: body.submitter_email,
        name: body.submitter_name || null,
        company: body.company,
        type: body.submitter_type || 'individual',
        total_submissions: 1,
      }, {
        onConflict: 'email',
        ignoreDuplicates: false,
      });

    return NextResponse.json({
      success: true,
      message: "Job submitted successfully! It will be reviewed by our team shortly.",
      job: data,
    });

  } catch (error) {
    console.error("API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

// GET endpoint to fetch submission stats
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const email = searchParams.get('email');

    if (!email) {
      return NextResponse.json(
        { error: "Email parameter required" },
        { status: 400 }
      );
    }

    const { data, error } = await supabase
      .from("jobs")
      .select("id, title, company, status, submitted_at")
      .eq("submitter_email", email)
      .order("submitted_at", { ascending: false });

    if (error) {
      return NextResponse.json(
        { error: "Failed to fetch submissions" },
        { status: 500 }
      );
    }

    return NextResponse.json({ submissions: data });
  } catch (error) {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}