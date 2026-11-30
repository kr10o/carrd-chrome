// GitHub Contents API Publisher & jsDelivr Cache Purger
function utf8ToBase64(str) {
  const bytes = new TextEncoder().encode(str);
  let binary = "";
  for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
  return btoa(binary);
}

async function upsertGitHubFile({ owner, repo, branch, token, path, base64Content, message }) {
  const apiUrl = `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/contents/${path}`;
  const headers = {
    Authorization: `Bearer ${token}`,
    Accept: "application/vnd.github+json",
    "Content-Type": "application/json"
  };

  let existingSha = undefined;
  const getRes = await fetch(`${apiUrl}?ref=${encodeURIComponent(branch)}`, { headers });
  if (getRes.ok) {
    const existing = await getRes.json();
    existingSha = existing.sha;
  }

  const putRes = await fetch(apiUrl, {
    method: "PUT",
    headers,
    body: JSON.stringify({
      message,
      content: base64Content,
      branch,
      sha: existingSha
    })
  });

  if (!putRes.ok) {
    const errText = await putRes.text();
    throw new Error(`GitHub PUT ${path} failed (${putRes.status}): ${errText}`);
  }
}

export async function publishBundleToGitHubAndPurge({
  owner,
  repo,
  branch = "main",
  token,
  compiledManifests,
  stagedBinaries = []
}) {
  if (!owner || !repo || !token) {
    throw new Error("GitHub Owner, Repository, and PAT are required.");
  }

  const log = [];
  const filesToPush = [
    {
      path: "jsdelivr-cdn-bundle/data/catalog.json",
      b64: utf8ToBase64(JSON.stringify(compiledManifests.catalogJson, null, 2))
    },
    {
      path: "jsdelivr-cdn-bundle/data/scene-home.json",
      b64: utf8ToBase64(JSON.stringify(compiledManifests.sceneHomeJson, null, 2))
    },
    {
      path: "jsdelivr-cdn-bundle/data/seo-routes.json",
      b64: utf8ToBase64(JSON.stringify(compiledManifests.seoRoutesJson, null, 2))
    },
    {
      path: "jsdelivr-cdn-bundle/data/search-index.json",
      b64: utf8ToBase64(JSON.stringify(compiledManifests.searchIndexJson))
    },
    ...stagedBinaries
  ];

  for (const file of filesToPush) {
    await upsertGitHubFile({
      owner,
      repo,
      branch,
      token,
      path: file.path,
      base64Content: file.b64,
      message: `chore(studio): publish ${file.path}`
    });
    log.push(`Committed ${file.path}`);

    // Purge jsDelivr edge cache if using mutable branch ref
    const purgeUrl = `https://purge.jsdelivr.net/gh/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}@${encodeURIComponent(branch)}/${file.path}`;
    await fetch(purgeUrl).catch(() => {});
  }

  log.push(`jsDelivr purge requested for @${branch}.`);
  return log.join("\n");
}
