# KAxvero V10 for Cloudflare Workers

This package uses a Worker and Workers Static Assets. The website and download API deploy together.

1. Extract the ZIP. In the Git repository connected to Cloudflare, put wrangler.jsonc, src/ and public/ together in the deployment root. Keep the repository's .git directory and any unrelated files. Remove the old website copies at the top level and the obsolete functions/api/latest-release.js after checking the new files.
2. Set the name in wrangler.jsonc to the exact Worker name shown under Workers & Pages. The supplied name is kaxvero.
3. For a repository with wrangler.jsonc at the top level, use the repository root as the Cloudflare root directory. Leave the build command empty. Use npx wrangler deploy as the deploy command.
4. Commit and push the extracted files to your connected production branch. A ZIP committed as a single file will not work.
5. Check /, /products.html, /tools.html and /api/latest-release on the deployed domain. The API should return JSON with tag_name and assets.

No framework build is needed. Keep public/_headers and public/_redirects in place. The optional GITHUB_TOKEN can be set as a Worker secret for GitHub API rate limits. Never put a token into public/ or commit one to Git.

For a local check use npx wrangler deploy --dry-run or npx wrangler dev from the folder containing wrangler.jsonc.
