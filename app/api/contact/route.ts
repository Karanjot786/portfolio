import { NextResponse } from "next/server";
import { z } from "zod";

const contactSchema = z.object({
    name: z.string().trim().min(2, "Name must be at least 2 characters").max(120),
    email: z.string().trim().email("Please enter a valid email"),
    message: z.string().trim().min(10, "Message must be at least 10 characters").max(5000),
    website: z.string().optional(), // honeypot field
});

type ContactPayload = z.infer<typeof contactSchema>;

function getClientIp(request: Request): string {
    const forwardedFor = request.headers.get("x-forwarded-for");
    if (forwardedFor) {
        return forwardedFor.split(",")[0]?.trim() || "unknown";
    }

    return request.headers.get("x-real-ip") || "unknown";
}

async function sendViaWebhook(payload: ContactPayload, request: Request) {
    const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
    if (!webhookUrl) {
        return false;
    }

    const response = await fetch(webhookUrl, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            ...payload,
            submittedAt: new Date().toISOString(),
            ip: getClientIp(request),
            userAgent: request.headers.get("user-agent") || "unknown",
            source: "portfolio-contact-form",
        }),
    });

    if (!response.ok) {
        throw new Error(`Webhook delivery failed with status ${response.status}`);
    }

    return true;
}

async function sendViaResend(payload: ContactPayload) {
    const apiKey = process.env.RESEND_API_KEY;
    const to = process.env.CONTACT_TO_EMAIL;
    const from = process.env.CONTACT_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>";

    if (!apiKey || !to) {
        return false;
    }

    const html = `
      <h2>New portfolio contact submission</h2>
      <p><strong>Name:</strong> ${payload.name}</p>
      <p><strong>Email:</strong> ${payload.email}</p>
      <p><strong>Message:</strong></p>
      <pre style="white-space: pre-wrap; font-family: inherit;">${payload.message}</pre>
    `;

    const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
            Authorization: `Bearer ${apiKey}`,
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            from,
            to: [to],
            reply_to: payload.email,
            subject: `Portfolio contact: ${payload.name}`,
            html,
        }),
    });

    if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Resend delivery failed: ${response.status} ${errorText}`);
    }

    return true;
}

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const result = contactSchema.safeParse(body);

        if (!result.success) {
            return NextResponse.json(
                {
                    error: "Invalid form payload",
                    issues: result.error.flatten(),
                },
                { status: 400 }
            );
        }

        const payload = result.data;

        // Honeypot: silently accept if bots fill this field.
        if (payload.website && payload.website.trim().length > 0) {
            return NextResponse.json({ ok: true, message: "Message received" }, { status: 200 });
        }

        const deliveredViaWebhook = await sendViaWebhook(payload, request);
        const deliveredViaResend = deliveredViaWebhook
            ? false
            : await sendViaResend(payload);

        if (!deliveredViaWebhook && !deliveredViaResend) {
            return NextResponse.json(
                {
                    error: "Contact delivery is not configured on this deployment.",
                    message:
                        "Set CONTACT_WEBHOOK_URL or RESEND_API_KEY + CONTACT_TO_EMAIL to enable contact delivery.",
                },
                { status: 503 }
            );
        }

        return NextResponse.json(
            {
                ok: true,
                message: "Thanks for reaching out. Your message was sent successfully.",
            },
            { status: 200 }
        );
    } catch (error) {
        console.error("Contact API error:", error);
        return NextResponse.json(
            { error: "Something went wrong while sending your message." },
            { status: 500 }
        );
    }
}
