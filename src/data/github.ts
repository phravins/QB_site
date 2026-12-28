/** Asks GitHub's API for JSON while the site is being built, and gives up after eight seconds. */
export async function githubJson(url: string): Promise<unknown> {
  const token = process.env.GITHUB_TOKEN;
  const response = await fetch(url, {
    headers: { Accept: "application/vnd.github+json", ...(token ? { Authorization: `Bearer ${token}` } : {}) },
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error(`GitHub answered ${response.status}`);
  return response.json();
}
