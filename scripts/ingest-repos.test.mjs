import { describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import {
  extractFirstSentence,
  buildFallbackFde,
  validateFdePayload,
  ingestRepositories,
} from "./ingest-repos.mjs";

describe("extractFirstSentence", () => {
  it("strips badges, headings, and extracts the first clean sentence", () => {
    const readme = `
# Project Title
[![Build](https://img.shields.io/badge/build-passing-green)](https://example.com)

![Preview](./demo.png)

A deterministic pipeline for flagging [anomalous UPI transfers](https://example.com) in real time. Built for speed.
`;
    const result = extractFirstSentence(readme);
    assert.equal(
      result,
      "A deterministic pipeline for flagging anomalous UPI transfers in real time."
    );
  });

  it("returns empty string when README has no prose", () => {
    assert.equal(extractFirstSentence("# Only Heading\n![badge](x.svg)"), "");
  });
});

describe("buildFallbackFde", () => {
  it("falls back to GitHub description before README first sentence", () => {
    const fde = buildFallbackFde(
      {
        name: "sample-repo",
        description: "GitHub API short description.",
        language: "TypeScript",
        homepage: "",
        topics: ["ai"],
      },
      "README first sentence should not override description."
    );
    assert.equal(validateFdePayload(fde), true);
    assert.equal(fde.problem, "GitHub API short description.");
    assert.equal(fde.deploymentStatus, "ACTIVE");
  });

  it("falls back to README first sentence when GitHub description is blank", () => {
    const fde = buildFallbackFde(
      { name: "sample-repo", description: "", language: "Python", homepage: "https://demo.app" },
      "# Header\nDetects fraud anomalies using gradient boosted trees. More text."
    );
    assert.equal(validateFdePayload(fde), true);
    assert.equal(fde.problem, "Detects fraud anomalies using gradient boosted trees.");
    assert.equal(fde.deploymentStatus, "SHIPPED");
  });
});

describe("ingestRepositories SHA caching & AI resilience", () => {
  it("skips Groq on commit SHA cache hit and falls back gracefully on 429 error", async () => {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "portfolio-ingest-"));
    const dataDir = path.join(tmpDir, "data");
    fs.mkdirSync(dataDir, { recursive: true });

    // Pre-populate cache with a fresh SHA for repo-a and stale SHA for repo-b
    fs.writeFileSync(
      path.join(dataDir, "cache.json"),
      JSON.stringify({
        "testuser/repo-a": {
          sha: "sha-111",
          updatedAt: "2026-01-01T00:00:00.000Z",
          source: "groq",
          fde: {
            tagline: "Cached repo A tagline",
            problem: "Cached problem A",
            constraints: "Cached constraints A",
            build: "Cached build A",
            measure: "Cached measure A",
            limitations: "Cached limitations A",
            deploymentStatus: "SHIPPED",
          },
        },
      })
    );

    fs.writeFileSync(
      path.join(dataDir, "overrides.json"),
      JSON.stringify({ pinned: [], excludeRepos: [] })
    );

    let groqCalledFor = [];

    const mockFetch = async (url) => {
      if (url.includes("/users/testuser/repos")) {
        return new Response(
          JSON.stringify([
            {
              name: "repo-a",
              full_name: "testuser/repo-a",
              description: "Repo A desc",
              language: "TypeScript",
              default_branch: "main",
              pushed_at: "2026-12-01T00:00:00Z",
              html_url: "https://github.com/testuser/repo-a",
              homepage: "https://a.example.com",
              fork: false,
              archived: false,
              topics: ["portfolio"],
            },
            {
              name: "repo-b",
              full_name: "testuser/repo-b",
              description: "Repo B fallback description.",
              language: "Python",
              default_branch: "main",
              pushed_at: "2026-12-02T00:00:00Z",
              html_url: "https://github.com/testuser/repo-b",
              homepage: "",
              fork: false,
              archived: false,
              topics: ["portfolio"],
            },
          ]),
          { status: 200 }
        );
      }

      if (url.includes("/repos/testuser/repo-a/commits/main")) {
        return new Response(JSON.stringify({ sha: "sha-111" }), { status: 200 });
      }
      if (url.includes("/repos/testuser/repo-b/commits/main")) {
        return new Response(JSON.stringify({ sha: "sha-222" }), { status: 200 });
      }
      if (url.includes("/readme")) {
        return new Response("Fallback readme sentence for repo B.", { status: 200 });
      }
      if (url.includes("api.groq.com")) {
        groqCalledFor.push(url);
        return new Response("Rate limit exceeded", { status: 429 });
      }
      return new Response("Not found", { status: 404 });
    };

    const { cache, payload } = await ingestRepositories({
      rootDir: tmpDir,
      username: "testuser",
      groqApiKey: "gsk_fake_test_key",
      fetchImpl: mockFetch,
    });

    assert.equal(payload.metrics.cacheHits, 1, "repo-a should hit commit SHA cache");
    assert.equal(payload.metrics.fallbacks, 1, "repo-b should cleanly fall back on Groq 429");
    assert.equal(groqCalledFor.length, 2, "repo-b retried once after 429, repo-a skipped Groq");
    assert.equal(cache["testuser/repo-b"].sha, "sha-222");
    assert.equal(cache["testuser/repo-b"].source, "fallback");
    assert.equal(
      payload.projects.find((p) => p.repo === "testuser/repo-b").fde.problem,
      "Repo B fallback description."
    );
  });
});
