const GITHUB_API = 'https://api.github.com'

/**
 * Fetches public repos for a GitHub user, most recently updated first.
 * @param {{ username: string, perPage?: number }} options
 * @returns {Promise<import('./types').GitHubRepo[]>}
 */
export async function fetchGitHubRepos({ username, perPage = 100 } = {}) {
  const url = `${GITHUB_API}/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=${perPage}`
  const res = await fetch(url)
  if (!res.ok) {
    const msg = res.status === 404 ? `User "${username}" not found` : `GitHub API error: ${res.status}`
    throw new Error(msg)
  }
  return res.json()
}

/**
 * Keeps only repos worth showing on the portfolio: your own work (no forks),
 * not archived, with a description, and not the profile README repo.
 * Add a description on GitHub to make a repo appear here.
 * @param {import('./types').GitHubRepo[]} repos
 * @param {{ username: string, limit?: number }} options
 */
export function selectFeaturedRepos(repos, { username, limit = 6 }) {
  const profileRepo = username.toLowerCase()
  return repos
    .filter(
      (repo) =>
        !repo.fork &&
        !repo.archived &&
        repo.description?.trim() &&
        repo.name.toLowerCase() !== profileRepo
    )
    .slice(0, limit)
}
