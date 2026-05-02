import { Redis } from "@upstash/redis";
import { NextRequest, NextResponse } from "next/server";

const redis = Redis.fromEnv();
export const config = {
	runtime: "edge",
};

const SLUG_PATTERN = /^[a-z0-9](?:[a-z0-9-]{0,62}[a-z0-9])?$/;

export default async function incr(req: NextRequest): Promise<NextResponse> {
	if (req.method !== "POST") {
		return new NextResponse("use POST", { status: 405 });
	}
	if (req.headers.get("Content-Type") !== "application/json") {
		return new NextResponse("must be json", { status: 400 });
	}

	let body: unknown;
	try {
		body = await req.json();
	} catch {
		return new NextResponse("Invalid JSON", { status: 400 });
	}
	if (typeof body !== "object" || body === null) {
		return new NextResponse("Invalid body", { status: 400 });
	}
	const slug = (body as { slug?: unknown }).slug;
	if (typeof slug !== "string" || !SLUG_PATTERN.test(slug)) {
		return new NextResponse("Invalid slug", { status: 400 });
	}

	const ip = req.ip;
	if (ip) {
		// Hash the IP in order to not store it directly in your db.
		const buf = await crypto.subtle.digest(
			"SHA-256",
			new TextEncoder().encode(ip),
		);
		const hash = Array.from(new Uint8Array(buf))
			.map((b) => b.toString(16).padStart(2, "0"))
			.join("");

		// deduplicate the ip for each slug
		const isNew = await redis.set(["deduplicate", hash, slug].join(":"), true, {
			nx: true,
			ex: 24 * 60 * 60,
		});
		if (!isNew) {
			return new NextResponse(null, { status: 202 });
		}
	}
	await redis.incr(["pageviews", "projects", slug].join(":"));
	return new NextResponse(null, { status: 202 });
}
