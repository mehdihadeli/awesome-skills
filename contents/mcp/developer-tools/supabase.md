---
name: Supabase
vendor: Supabase
repo: supabase/mcp
category: developer-tools
summary: "Supabase's hosted MCP server for database queries, migrations, Edge Functions, logs and security and performance advisors, scoped to one project. Lets an agent inspect and change a Supabase backend from the editor."
tags: [supabase, postgres, database, edge-functions]
added: 2026-12-16
tier: reliable
trust: official
transports: [http]
auth: oauth
language: TypeScript
endpoint: https://mcp.supabase.com/mcp
docs: https://supabase.com/docs/guides/getting-started/mcp
homepage: https://supabase.com/
setup:
  requires: A Supabase account. Sign in through OAuth when the client asks. Use the Supabase CLI URL http://localhost:54321/mcp for local development.
  docs: https://supabase.com/docs/guides/getting-started/mcp
  methods:
    - id: remote
      label: Remote URL
      kind: mcp
      note: Works with any client that supports Streamable HTTP. Scope with ?project_ref=<id> and limit writes with ?read_only=true.
      steps:
        - run: https://mcp.supabase.com/mcp?project_ref=YOUR_PROJECT_REF&read_only=true
          note: Authenticate through the OAuth flow the client opens.
    - id: claude-code
      label: Claude Code
      kind: mcp
      note: Adds the server to the project config.
      steps:
        - run: claude mcp add --scope project --transport http supabase "https://mcp.supabase.com/mcp"
server:
  name: supabase
  url: https://mcp.supabase.com/mcp?project_ref=YOUR_PROJECT_REF&read_only=true
tools:
  - name: list_tables
    description: Lists all tables in the database.
  - name: execute_sql
    description: Runs a SQL query. Destructive statements ask for confirmation when the client supports forms.
  - name: apply_migration
    description: Applies a database migration.
  - name: list_migrations
    description: Lists database migrations.
  - name: get_advisors
    description: Returns security and performance advisors for the project.
  - name: query_logs
    description: Runs a read-only SQL query against project logs.
  - name: generate_typescript_types
    description: Generates TypeScript types from the database schema.
  - name: deploy_edge_function
    description: Deploys an Edge Function.
  - name: search_docs
    description: Searches Supabase documentation.
---

The Supabase MCP server lets an agent inspect and change a Supabase project: list tables, run SQL, apply migrations, deploy Edge Functions and read logs.

Scope the connection with `project_ref` and turn on `read_only` for production or diagnostic work. Enable only the feature groups you need with `features`. Keep manual tool approval on, because prompt injection through stored data is the main risk.
