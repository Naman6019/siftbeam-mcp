# Contributing

This repository is generated from the Siftbeam.dev monorepo, where the MCP
server is `apps/mcp` and the tool definitions are `packages/contracts`
(vendored here as `src/contracts/`). It is regenerated on every release, so a
change made only here is overwritten by the next export.

Issues and pull requests are welcome here. An accepted pull request is ported
upstream and arrives back in the next export.

## Develop

```bash
npm install
npm test        # builds, bundles, builds the curl artifact, then drives dist/cli.js
```

`npm run mcpb` builds the one-file MCPB bundle (`dist/*.mcpb`) used for
Claude Desktop and Smithery.

`npm run standalone` builds `dist/siftbeam-mcp.mjs`, the self-contained file the
curl installer downloads, plus its `.sha256`. It is a release asset, not part of
the npm package.

The Claude Code and Antigravity plugins live beside the MCP server in
`apps/mcp` in the monorepo: `.claude-plugin/`, `.antigravity-plugin/`,
`.mcp.json`, `mcp_config.json` and `skills/`. They are copied here unchanged by
the export. `skills/find-buying-intent/SKILL.md` is shared by both clients.

## Publish (maintainers)

```bash
npm publish                      # npm: @siftbeam.dev/mcp
mcp-publisher publish            # official MCP Registry, reads server.json
npm run mcpb && smithery mcp publish ./dist/siftbeam-mcp-<version>.mcpb -n siftbeam/mcp
npm run standalone
gh release create v<version> dist/siftbeam-mcp.mjs dist/siftbeam-mcp.mjs.sha256 \
  --title "v<version>" --notes "<summary>"
```

The release asset names matter: `https://siftbeam.dev/install.sh --stdio` looks
for `siftbeam-mcp.mjs` on the latest release and refuses a checksum mismatch.

Bump `version` in package.json and both versions in server.json together;
`npm test` fails if they disagree.
