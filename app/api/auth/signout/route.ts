import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
    const supabase = await createClient()

    // Check if a session exists before attempting to sign out
    const {
        data: { session },
    } = await supabase.auth.getSession()

    if (session) {
        await supabase.auth.signOut()
    }

    const url = new URL(request.url)
    return NextResponse.redirect(`${url.origin}/admin/login`, {
        status: 301,
    })
}
