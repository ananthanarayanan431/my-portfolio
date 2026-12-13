// Numbers for the "Stats" list in the sidebar.
//
// GitHub followers and public repos are fetched when the site is built and
// refreshed in the visitor's browser, so these are only fallbacks if GitHub
// can't be reached. LinkedIn does not let other sites read follower counts,
// so `linkedinFollowers` is set by hand; leave it null to hide that cell.

export const SOCIAL_STATS = {
  githubFollowers: 118,
  githubRepos: 98,
  linkedinFollowers: 3191 as number | null, // as of Nov 2026
};
