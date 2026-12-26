# The JAK Labs MCP server and its listings

The server is `src/app/mcp/route.ts` + `src/lib/mcp.ts` (tests: `src/lib/mcp.test.ts`),
live at `https://jaklabs.io/mcp` since 2026-12-26. Two tools: `list_services` (services and
the published managed-AI prices) and `request_audit` (an enquiry through the contact Lambda).
**Request only, by JD's choice (2026-12-26): it never books a time.**

## Listings

- **MCP Registry:** `server.json` is published as **`io.jaklabs/audit`** (v0.1.0, 2026-12-26,
  JD: "publish the MCP registry listing").
  Search: https://registry.modelcontextprotocol.io/v0/servers?search=jaklabs
- **Claude's connector directory:** submitted 2026-12-26, slug `jak-labs`, in review.

Both directories require the privacy policy and terms (`/privacy`, `/terms`, live 2026-12-26).
Publishing to either is outward-facing: JD's OK each time.

## How ownership is proved: DNS

The namespace `io.jaklabs` is proved by a TXT value on the apex of `jaklabs.io`:

    v=MCPv1; k=ed25519; p=CWputpR4C836MZ6agaRq7PrxddL8F9e2aiVlEpcXWeM=

⚠️ The apex TXT set also holds the SES SPF record and the Google site verification. Any edit
to it is an UPSERT of the WHOLE set; dropping either value breaks email sending or Search
Console. (HTTP proof at `/.well-known/mcp-registry-auth` would also work, since the apex
does not redirect, but it is a site change that publishes on merge.)

## Republishing (a new version)

1. Bump `version` here and validate: `cd docs/mcp && mcp-publisher validate`
2. Log in with DNS proof: `mcp-publisher login dns --domain jaklabs.io --private-key <hex>`.
   The private key lives only on the machine that publishes (chmod 600), never in git,
   never printed.
3. `mcp-publisher publish`, then confirm it in the search URL above.
