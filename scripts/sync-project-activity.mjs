import { readFile, rename, rm, writeFile } from 'node:fs/promises';

const catalog = JSON.parse(await readFile(new URL('../src/config/projects.json', import.meta.url)));
const output = new URL('../src/config/project-activity.json', import.meta.url);
const windowDays = 90;
const syncedAt = new Date().toISOString();
const since = new Date(Date.parse(syncedAt) - windowDays * 86_400_000).toISOString();
const token = process.env.GH_TOKEN || process.env.GITHUB_TOKEN;

function fetchCommits(url, credential) {
  return fetch(url, {
    headers: {
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
      ...(credential && { Authorization: `Bearer ${credential}` }),
    },
    redirect: 'error',
    signal: AbortSignal.timeout(15_000),
  });
}

async function readActivity(project) {
  const repository = new URL(project.github);
  if (
    repository.origin !== 'https://github.com' ||
    !/^\/[\w.-]+\/[\w.-]+\/?$/.test(repository.pathname)
  ) {
    throw new Error(`Invalid GitHub repository URL for ${project.id}`);
  }

  const url = new URL(
    `/repos${repository.pathname.replace(/\/$/, '')}/commits`,
    'https://api.github.com'
  );
  url.search = new URLSearchParams({ since, until: syncedAt, per_page: '100' });
  let credential = token;
  let commits = 0;
  let lastCommitAt = null;
  let page = 1;

  while (true) {
    url.searchParams.set('page', String(page));
    let response = await fetchCommits(url, credential);
    if (page === 1 && credential && [401, 403, 404].includes(response.status)) {
      await response.body?.cancel();
      credential = undefined;
      response = await fetchCommits(url, credential);
    }

    // The commits API returns a conflict for an empty repository.
    if (page === 1 && response.status === 409) {
      await response.body?.cancel();
      return [project.id, { commits: 0, lastCommitAt: null }];
    }
    if (!response.ok) {
      await response.body?.cancel();
      throw new Error(`GitHub returned HTTP ${response.status} for ${project.id}`);
    }

    const entries = await response.json();
    commits += entries.length;
    for (const entry of entries) {
      const committedAt = entry.commit.committer.date;
      if (!lastCommitAt || committedAt > lastCommitAt) lastCommitAt = committedAt;
    }
    if (!response.headers.get('link')?.includes('rel="next"')) break;
    page += 1;
  }

  return [project.id, { commits, lastCommitAt }];
}

// Publish a snapshot only after all projects have been measured for the same window.
const results = await Promise.all(catalog.filter(project => project.github).map(readActivity));
const temp = new URL(`./.project-activity.${process.pid}.tmp`, output);
try {
  await writeFile(
    temp,
    JSON.stringify({ syncedAt, windowDays, byProject: Object.fromEntries(results) }, null, 2) + '\n'
  );
  await rename(temp, output);
} finally {
  await rm(temp, { force: true });
}
console.log(`Synced GitHub activity for ${results.length} projects.`);
