import { NextRequest, NextResponse } from "next/server";
import axios from "axios";
import * as cheerio from "cheerio";

interface ScrapedJob {
  title: string;
  company: string;
  location: string;
  description: string;
  requirements: string[];
  skills: string[];
  job_type: string;
  is_remote: boolean;
}

// Keywords to extract skills
const SKILL_KEYWORDS = [
  'react', 'vue', 'angular', 'svelte', 'next.js', 'nuxt', 'gatsby',
  'javascript', 'typescript', 'js', 'ts', 'es6', 'es2020',
  'html', 'css', 'sass', 'scss', 'less', 'tailwind', 'bootstrap',
  'redux', 'mobx', 'zustand', 'recoil',
  'webpack', 'vite', 'rollup', 'parcel',
  'jest', 'cypress', 'playwright', 'testing library',
  'git', 'github', 'gitlab',
  'aws', 'gcp', 'azure', 'vercel', 'netlify',
  'docker', 'kubernetes', 'ci/cd',
  'graphql', 'rest', 'api', 'json',
];

export async function POST(request: NextRequest) {
  try {
    const { url } = await request.json();

    if (!url) {
      return NextResponse.json(
        { error: "URL is required" },
        { status: 400 }
      );
    }

    // Validate URL
    const urlRegex = /^https?:\/\/.+/;
    if (!urlRegex.test(url)) {
      return NextResponse.json(
        { error: "Invalid URL format" },
        { status: 400 }
      );
    }

    // Detect ATS type
    const atsType = detectATSType(url);
    
    // Scrape based on ATS type
    let scrapedData: Partial<ScrapedJob> = {};
    
    try {
      switch (atsType) {
        case 'greenhouse':
          scrapedData = await scrapeGreenhouse(url);
          break;
        case 'lever':
          scrapedData = await scrapeLever(url);
          break;
        case 'linkedin':
          scrapedData = await scrapeLinkedIn(url);
          break;
        default:
          scrapedData = await scrapeGeneric(url);
      }
    } catch (scrapeError) {
      console.error("Scraping error:", scrapeError);
      return NextResponse.json(
        { 
          error: "Could not extract job details automatically. Please use manual form.",
          partial: true,
          data: { title: "", company: "", location: "", description: "" }
        },
        { status: 200 }
      );
    }

    return NextResponse.json({
      success: true,
      data: scrapedData,
      ats: atsType,
    });

  } catch (error) {
    console.error("API error:", error);
    return NextResponse.json(
      { error: "Failed to scrape job details" },
      { status: 500 }
    );
  }
}

function detectATSType(url: string): string {
  if (url.includes('boards.greenhouse.io') || url.includes('job-boards.greenhouse.io')) {
    return 'greenhouse';
  }
  if (url.includes('jobs.lever.co')) {
    return 'lever';
  }
  if (url.includes('linkedin.com/jobs')) {
    return 'linkedin';
  }
  if (url.includes('myworkdayjobs.com')) {
    return 'workday';
  }
  return 'generic';
}

async function scrapeGreenhouse(url: string): Promise<Partial<ScrapedJob>> {
  const response = await axios.get(url, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
    },
    timeout: 10000,
  });

  const $ = cheerio.load(response.data);
  
  const title = $('h1.app-title, .job-post-title, h1').first().text().trim();
  const company = $('.company-name, .app-header-company-name, a[href*="/company/"]').first().text().trim();
  const location = $('.location, .job-post-location').first().text().trim();
  const description = $('#content, .job-post-content, .job-description').first().text().trim();
  
  return {
    title,
    company,
    location,
    description: description.substring(0, 2000),
    requirements: extractRequirements(description),
    skills: extractSkills(description),
    job_type: 'full_time',
    is_remote: description.toLowerCase().includes('remote'),
  };
}

async function scrapeLever(url: string): Promise<Partial<ScrapedJob>> {
  // Lever API is more reliable
  const match = url.match(/jobs\.lever\.co\/([^\/]+)\/([^\/]+)/);
  if (match) {
    const [, company, postingId] = match;
    const apiUrl = `https://api.lever.co/v0/postings/${company}/${postingId}`;
    
    try {
      const response = await axios.get(apiUrl, { timeout: 10000 });
      const data = response.data;
      
      return {
        title: data.text || '',
        company: company.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
        location: data.categories?.location || '',
        description: data.description || '',
        requirements: data.lists?.find((l: any) => l.text?.toLowerCase().includes('requirement'))?.content?.split('\n').filter((s: string) => s.trim()) || [],
        skills: extractSkills(data.description + ' ' + data.text),
        job_type: data.categories?.commitment || 'full_time',
        is_remote: (data.categories?.location || '').toLowerCase().includes('remote'),
      };
    } catch (e) {
      // Fallback to HTML scraping
    }
  }
  
  return scrapeGeneric(url);
}

async function scrapeLinkedIn(url: string): Promise<Partial<ScrapedJob>> {
  // LinkedIn blocks scraping, return empty with message
  return {
    title: '',
    company: '',
    location: '',
    description: 'LinkedIn jobs cannot be auto-scraped due to restrictions. Please enter details manually.',
    requirements: [],
    skills: [],
    job_type: 'full_time',
    is_remote: false,
  };
}

async function scrapeGeneric(url: string): Promise<Partial<ScrapedJob>> {
  const response = await axios.get(url, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
    },
    timeout: 10000,
  });

  const $ = cheerio.load(response.data);
  
  // Try common selectors
  const title = $('h1').first().text().trim() || 
                $('meta[property="og:title"]').attr('content') || '';
  
  const description = $('meta[property="og:description"]').attr('content') || 
                     $('meta[name="description"]').attr('content') ||
                     $('article, main, .job-description, .description').first().text().trim() || '';
  
  return {
    title,
    company: '',
    location: '',
    description: description.substring(0, 2000),
    requirements: extractRequirements(description),
    skills: extractSkills(description),
    job_type: 'full_time',
    is_remote: description.toLowerCase().includes('remote'),
  };
}

function extractRequirements(text: string): string[] {
  const requirements: string[] = [];
  const lines = text.split('\n');
  
  let inRequirements = false;
  for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed.toLowerCase().includes('requirement') || 
        trimmed.toLowerCase().includes('qualification')) {
      inRequirements = true;
      continue;
    }
    if (inRequirements && (trimmed.startsWith('•') || trimmed.startsWith('-') || trimmed.startsWith('*'))) {
      requirements.push(trimmed.substring(1).trim());
    }
    if (inRequirements && trimmed.length > 0 && !trimmed.startsWith('•') && !trimmed.startsWith('-')) {
      inRequirements = false;
    }
  }
  
  return requirements.slice(0, 8);
}

function extractSkills(text: string): string[] {
  const found: string[] = [];
  const lowerText = text.toLowerCase();
  
  for (const skill of SKILL_KEYWORDS) {
    if (lowerText.includes(skill.toLowerCase()) && !found.includes(skill)) {
      found.push(skill);
    }
  }
  
  return found.slice(0, 10);
}