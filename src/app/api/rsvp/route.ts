import { NextRequest, NextResponse } from 'next/server';

interface RSVPBody {
    name: string;
    email: string;
    guest_count: number;
    dietary_restrictions?: string;
    accommodation_needed: boolean;
}

// Simple in-memory rate limiting (for production, use Redis or similar)
const rateLimitMap = new Map<string, { count: number; timestamp: number }>();
const RATE_LIMIT_WINDOW = 60 * 60 * 1000; // 1 hour
const RATE_LIMIT_MAX = 5;

function checkRateLimit(ip: string): boolean {
    const now = Date.now();
    const record = rateLimitMap.get(ip);

    if (!record || now - record.timestamp > RATE_LIMIT_WINDOW) {
        rateLimitMap.set(ip, { count: 1, timestamp: now });
        return true;
    }

    if (record.count >= RATE_LIMIT_MAX) {
        return false;
    }

    record.count++;
    return true;
}

function validateEmail(email: string): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(request: NextRequest) {
    try {
        // Rate limiting
        const ip = request.headers.get('x-forwarded-for') ||
            request.headers.get('x-real-ip') ||
            'unknown';

        if (!checkRateLimit(ip)) {
            return NextResponse.json(
                { error: 'Too many requests. Please try again later.' },
                { status: 429 }
            );
        }

        const body: RSVPBody = await request.json();

        // Validation
        if (!body.name?.trim()) {
            return NextResponse.json(
                { error: 'Name is required' },
                { status: 400 }
            );
        }

        if (!body.email?.trim() || !validateEmail(body.email)) {
            return NextResponse.json(
                { error: 'Valid email is required' },
                { status: 400 }
            );
        }

        if (body.guest_count < 1 || body.guest_count > 5) {
            return NextResponse.json(
                { error: 'Guest count must be between 1 and 5' },
                { status: 400 }
            );
        }

        // For now, just log the RSVP (Supabase integration will be added)
        console.log('New RSVP received:', {
            name: body.name,
            email: body.email,
            guest_count: body.guest_count,
            dietary_restrictions: body.dietary_restrictions || '',
            accommodation_needed: body.accommodation_needed,
            timestamp: new Date().toISOString(),
        });

        // TODO: Save to Supabase database
        // const { data, error } = await supabase
        //   .from('guests')
        //   .insert([{
        //     name: body.name,
        //     email: body.email,
        //     guest_count: body.guest_count,
        //     dietary_restrictions: body.dietary_restrictions,
        //     accommodation_needed: body.accommodation_needed,
        //     status: 'attending',
        //   }]);

        // TODO: Send confirmation email via Resend
        // await resend.emails.send({
        //   from: 'event@nos30ans.com',
        //   to: body.email,
        //   subject: 'RSVP Confirmation - Nos 30 ans',
        //   html: `<p>Thank you for confirming!</p>`,
        // });

        return NextResponse.json(
            {
                message: 'RSVP received successfully!',
                data: {
                    name: body.name,
                    guest_count: body.guest_count,
                }
            },
            { status: 200 }
        );

    } catch (error) {
        console.error('RSVP error:', error);
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}

export async function GET() {
    return NextResponse.json(
        { message: 'RSVP API - Use POST to submit an RSVP' },
        { status: 200 }
    );
}
