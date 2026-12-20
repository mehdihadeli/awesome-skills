---
name: Stripe
vendor: Stripe
repo: stripe/agent-toolkit
category: developer-tools
summary: "Stripe's hosted MCP server for searching the Stripe API and documentation and reading payment data. Write actions run only after human confirmation."
tags: [stripe, payments, billing, api]
added: 2026-12-16
tier: reliable
trust: official
transports: [http]
auth: oauth
endpoint: https://mcp.stripe.com
docs: https://docs.stripe.com/mcp
homepage: https://stripe.com/
setup:
  requires: A Stripe account. OAuth preferred, or an agent API key for clients without OAuth. Full-access secret keys stop working January 11, 2027.
  docs: https://docs.stripe.com/mcp
  methods:
    - id: plugin
      label: Stripe CLI plugin
      kind: package
      note: Configures the MCP server and installs the Stripe skills.
      steps:
        - run: stripe agent setup
    - id: claude-code
      label: Claude Code
      kind: mcp
      note: Authenticates with OAuth after you add the server, using /mcp.
      steps:
        - run: claude mcp add --transport http stripe https://mcp.stripe.com/
server:
  name: stripe
  url: https://mcp.stripe.com
tools:
  - name: stripe_api_search
    description: Searches Stripe API methods by keyword.
  - name: stripe_api_details
    description: Returns the parameters for a specific Stripe API method.
  - name: stripe_api_read
    description: Runs any Stripe API GET method to read data.
  - name: stripe_api_write
    description: Runs Stripe API POST, PATCH, PUT and DELETE methods. Some actions need human confirmation.
  - name: get_stripe_account_info
    description: Retrieves the connected Stripe account.
  - name: search_stripe_documentation
    description: Searches the Stripe documentation and knowledge base.
  - name: stripe_implementation_planner
    description: Guides an integration plan for payments, billing or selling online.
  - name: send_stripe_feedback
    description: Sends feedback about Stripe products.
---

The Stripe MCP server gives an agent access to the Stripe API through a small set of generic tools, so the full API stays available without filling the context window with one tool per endpoint.

Write actions such as refunds show a Human confirmation step in the Stripe Dashboard, separate from your client's tool approval. Test integrations in sandbox mode first. Full-access secret keys stop working on January 11, 2027, so use restricted keys with only the permissions the agent needs when OAuth is not an option.
