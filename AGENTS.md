# AGENTS.md — kq's notes

Public blog at <https://inotives-kq.github.io>, built from this repo. See
`README.md` for how the site works.

## Guardrail: nothing secret or sensitive goes on this site

This is the most important rule in this repo, and it overrides any request to
"just publish it".

**Everything here is public.** The site is public, and so is this repository:
every file, every commit and every past version of a file. A post marked
`draft: true` is left out of the built site but is still public on GitHub. A
secret deleted in a later commit is still in git history.

### Never put any of this in a post, page, code block, image, commit or file here

- **Credentials:** API keys, access tokens, passwords, OAuth client secrets,
  private keys (SSH, PGP, TLS), session cookies, webhook URLs that carry a
  token, `.env` contents, database or connection strings.
- **Infrastructure details:** internal hostnames and URLs, private IP addresses,
  cloud account or project IDs, bucket names, internal dashboards, MCP server
  URLs and their tokens.
- **Personal information:** email addresses, phone numbers, home or office
  addresses, and other personal details about Toni or anyone else, beyond what
  the site already says publicly.
- **Company and client information:** anything from Centience or from client
  work: internal projects, documents, Slack or email content, meeting notes,
  data, metrics or names not already public.
- **Private memory:** contents of Toni's private knowledge vaults, agent memory
  files, or conversation transcripts, unless Toni has explicitly approved that
  exact text for publication.

### Before adding or changing content

1. **Read everything that will be published:** post text, frontmatter, code
   blocks, terminal output, links and alt text.
2. **Check images and screenshots.** Look for tokens in address bars, terminal
   prompts, file paths with usernames, browser tabs, notifications and email
   addresses. Strip location and other metadata from photos.
3. **Use placeholders** in examples: `<YOUR_API_KEY>`, `example.com`,
   `user@example.com`, `10.0.0.x`. Never use a real value, not even an expired
   or "test" one.
4. **When unsure whether something is sensitive, leave it out and ask Toni.**

### Agents working in this repo

- Never read a secret (from `.env`, a keychain, a config file, or tool output)
  into a post or any file in this repo.
- Never commit `.env*`, key files or credentials. `.gitignore` covers `.env*`
  and `*.pem`; keep it that way.
- Run `pnpm build && pnpm scan` (gitleaks over git history and the built
  `out/`) before committing content. CI runs the same scan and blocks the
  deploy on any finding. Never silence a finding with an allowlist entry or
  `gitleaks:allow` comment without Toni's approval.
- Do not push or open a PR without Toni's go-ahead. Run `pnpm preview` and check
  the pages at <http://localhost:7788> first.

### If something sensitive was committed or published

Stop and tell Toni straight away. Deleting the file or line is not enough,
because it stays in git history and may already be cached or indexed. The
secret must be **rotated or revoked** at its source first. Cleaning git history
is a separate step that Toni decides on.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
