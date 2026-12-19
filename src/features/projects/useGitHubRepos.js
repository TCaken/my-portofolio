import { useQuery } from '@tanstack/react-query'
import { fetchGitHubRepos, selectFeaturedRepos } from './api'

const DEFAULT_USERNAME = 'tcaken'

/**
 * Fetches the user's featured GitHub repos with TanStack Query.
 * @param {{ username?: string, limit?: number }} [options]
 */
export function useGitHubRepos(options = {}) {
  const username = options.username ?? DEFAULT_USERNAME
  const limit = options.limit ?? 6
  return useQuery({
    queryKey: ['github', 'repos', username],
    queryFn: () => fetchGitHubRepos({ username }),
    select: (repos) => selectFeaturedRepos(repos, { username, limit }),
    staleTime: 1000 * 60 * 5, // 5 minutes
  })
}
