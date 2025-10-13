import { NextRequest } from "next/server";
import { promises as fs } from "fs";
import path from "path";

type Payload = {
  email?: string;
  company?: string;
};

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as Payload;
    const email = (body.email || "").trim().toLowerCase();
    const company = (body.company || "").trim();
    if (!email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      return new Response(JSON.stringify({ error: "Valid email required" }), { status: 400 });
    }

    const record = {
      email,
      company: company || null,
      created_at: new Date().toISOString(),
      ip: req.headers.get("x-forwarded-for") || null,
      ua: req.headers.get("user-agent") || null,
    };

    const outDir = path.join(process.cwd(), "signups");
    const outFile = path.join(outDir, "early-access.jsonl");
    await fs.mkdir(outDir, { recursive: true });
    await fs.appendFile(outFile, JSON.stringify(record) + "\n", "utf8");

    return new Response(JSON.stringify({ ok: true }), { status: 200 });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Server error";
    return new Response(JSON.stringify({ error: message }), { status: 500 });
  }
}
