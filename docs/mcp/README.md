# The JAK Labs MCP server and its listings

The server is `src/app/mcp/route.ts` + `src/lib/mcp.ts` (tests: `src/lib/mcp.test.ts`),
live at `https://jaklabs.io/mcp` once merged. Two tools: `list_services` (services and the
published managed-AI prices) and `request_audit` (an enquiry through the contact Lambda).
**Request only, by JD's choice (2026-12-26): it never books a time.**

`server.json` is the MCP Registry manifest for **`io.jaklabs/audit`**. NOT PUBLISHED YET.

## Before any listing

- jaklabs.io needs a privacy policy and terms of service page; both directories require them.
- Publishing to the Registry or Claude's directory is outward-facing: JD's OK each time.

## Proving the namespace

`jaklabs.io` serves the apex directly (no redirect to `www`, checked 2026-12-26), so either
proof works, unlike Haslett's apex, which 301s and forced DNS:

- **DNS:** an apex TXT record `v=MCPv1; k=ed25519; p=<public key>`. The apex TXT set already
  holds other values (SPF, verifications); an edit is an UPSERT of the WHOLE set.
- **HTTP:** the same line served at `/.well-known/mcp-registry-auth`, which is a site change
  that publishes on merge.

The private key lives only on the machine that publishes (chmod 600), never in git,
never printed. Steps match `haslett-website/docs/mcp/README.md`.
