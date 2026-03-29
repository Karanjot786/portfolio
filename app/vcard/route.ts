import { NextResponse } from "next/server";
import { siteConfig } from "@/config/site.config";

export const dynamic = "force-static";

function escapeVCard(value: string) {
    return value
        .replace(/\\/g, "\\\\")
        .replace(/\n/g, "\\n")
        .replace(/,/g, "\\,")
        .replace(/;/g, "\\;");
}

function parseName(fullName: string) {
    const [firstName, ...rest] = fullName.trim().split(" ");
    const lastName = rest.join(" ");
    return { firstName: firstName || "", lastName: lastName || "" };
}

export async function GET() {
    const { firstName, lastName } = parseName(siteConfig.author.name);
    const phone = (process.env.CONTACT_PHONE || "").replace(/[^\d+]/g, "");

    const lines = [
        "BEGIN:VCARD",
        "VERSION:3.0",
        `FN:${escapeVCard(siteConfig.author.name)}`,
        `N:${escapeVCard(lastName)};${escapeVCard(firstName)};;;`,
        `TITLE:${escapeVCard(siteConfig.tagline)}`,
        `EMAIL;TYPE=INTERNET:${escapeVCard(siteConfig.author.email)}`,
        phone ? `TEL;TYPE=CELL:${phone}` : "",
        `URL:${escapeVCard(siteConfig.url)}`,
        `ADR;TYPE=WORK:;;${escapeVCard(siteConfig.author.location.city)};${escapeVCard(siteConfig.author.location.country)};;;`,
        `NOTE:${escapeVCard(siteConfig.description)}`,
        "END:VCARD",
    ].filter(Boolean);

    return new NextResponse(lines.join("\r\n"), {
        status: 200,
        headers: {
            "Content-Type": "text/x-vcard; charset=utf-8",
            "Content-Disposition": "attachment; filename=karanjot-vcard.vcf",
        },
    });
}
