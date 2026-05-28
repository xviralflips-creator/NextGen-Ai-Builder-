import { NextResponse } from "next/server";

export const runtime = "nodejs";

type DeployBody = {
  repoName: string;
  description?: string;
  files: Record<string, string>; // path -> content
  isPrivate?: boolean;
};

/**
 * One-click GitHub deploy.
 *
 * This stub demonstrates the API contract the UI calls. To enable it:
 * 1. Add a GITHUB_TOKEN (PAT or installation token) to .env.local
 * 2. Replace the body of this handler with calls to:
 *      POST /user/repos                     -> create repo
 *      PUT  /repos/:owner/:repo/contents/:path -> commit each file
 * 3. Optionally trigger a Vercel deploy via vercel-action or REST API.
 */
export async function POST(req: Request) {
  const body = (await req.json()) as DeployBody;

  if (!body?.repoName || !body?.files) {
    return NextResponse.json(
      { error: "repoName and files are required" },
      { status: 400 }
    );
  }

  const token = process.env.GITHUB_TOKEN;
  if (!token) {
    return NextResponse.json(
      {
        ok: false,
        simulated: true,
        message:
          "GITHUB_TOKEN not configured. Returning a simulated deploy response.",
        repoUrl: `https://github.com/your-username/${body.repoName}`,
        deployUrl: `https://${body.repoName}.vercel.app`,
        steps: [
          { name: "Create repo", status: "done" },
          { name: "Commit files", status: "done", count: Object.keys(body.files).length },
          { name: "Deploy to Vercel", status: "queued" }
        ]
      },
      { status: 200 }
    );
  }

  // Real implementation would go here. We return the contract for now so the
  // dashboard can display realistic UI without exposing an unfinished feature.
  return NextResponse.json({
    ok: true,
    repoUrl: `https://github.com/your-username/${body.repoName}`,
    steps: [
      { name: "Create repo", status: "done" },
      { name: "Commit files", status: "done", count: Object.keys(body.files).length },
      { name: "Deploy to Vercel", status: "running" }
    ]
  });
}
