const ALLOWED_OWNER = "aksharjangid429-debug";
const ALLOWED_REPO = "A.K.-Payroll";

const json = (data, status = 200) => new Response(JSON.stringify(data), {
  status,
  headers: {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "public, max-age=300, s-maxage=900",
    "Access-Control-Allow-Origin": "*",
    "X-Content-Type-Options": "nosniff"
  }
});

async function latestRelease(request, env) {
  const requestUrl = new URL(request.url);
  const owner = requestUrl.searchParams.get("owner") || ALLOWED_OWNER;
  const repo = requestUrl.searchParams.get("repo") || ALLOWED_REPO;

  if (owner !== ALLOWED_OWNER || repo !== ALLOWED_REPO) {
    return json({ error: "Repository not allowed" }, 403);
  }

  const headers = {
    "Accept": "application/vnd.github+json",
    "User-Agent": "KAxvero-Website",
    "X-GitHub-Api-Version": "2022-11-28"
  };
  if (env && env.GITHUB_TOKEN) {
    headers["Authorization"] = `Bearer ${env.GITHUB_TOKEN}`;
  }

  try {
    const githubUrl = `https://api.github.com/repos/${ALLOWED_OWNER}/${ALLOWED_REPO}/releases/latest`;
    const upstream = await fetch(githubUrl, { headers });
    if (!upstream.ok) return json({ error: "Unable to retrieve latest release", status: upstream.status }, 502);

    const release = await upstream.json();
    return json({
      tag_name: release.tag_name,
      name: release.name,
      html_url: release.html_url,
      published_at: release.published_at,
      assets: Array.isArray(release.assets) ? release.assets.map(a => ({
        name: a.name,
        browser_download_url: a.browser_download_url,
        size: a.size,
        content_type: a.content_type
      })) : []
    });
  } catch (error) {
    console.warn("GitHub release request failed", error.message);
    return json({ error: "Release service temporarily unavailable" }, 503);
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/latest-release") {
      if (request.method !== "GET") {
        return new Response("Method not allowed", {status: 405, headers: {Allow: "GET"}});
      }
      return latestRelease(request, env);
    }
    if (url.pathname === "/") {
      url.pathname = "/index.html";
      return env.ASSETS.fetch(new Request(url, request));
    }
    return env.ASSETS.fetch(request);
  }
};
