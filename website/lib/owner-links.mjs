export function githubProfileUrl(owner) {
  return `https://github.com/${owner}`;
}

export function ownerOf(repo) {
  if (!repo) return null;
  const owner = repo.split("/")[0];
  return owner || null;
}
