---
name: MCP Toolbox for Databases
vendor: Google
repo: googleapis/mcp-toolbox
category: developer-tools
summary: "Open source MCP server from Google that gives an agent prebuilt or custom SQL tools for Postgres, MySQL, BigQuery, Spanner and about twenty other databases. Tools are declared in configuration, so you choose which queries the agent can run."
tags: [databases, sql, postgres, bigquery, mysql]
added: 2026-12-16
tier: reliable
trust: official
transports: [stdio, http]
auth: none
language: Go
docs: https://mcp-toolbox.dev/
homepage: https://github.com/googleapis/mcp-toolbox
setup:
  requires: Node.js for the npx route, or the toolbox binary or container image. Database connection details go in environment variables.
  docs: https://mcp-toolbox.dev/
  methods:
    - id: npx
      label: npx
      kind: package
      note: Runs the prebuilt Postgres tools over stdio. Replace postgres with another supported database.
      steps:
        - run: npx -y @toolbox-sdk/server --prebuilt=postgres --stdio
          note: Set the database connection variables before starting.
    - id: http
      label: HTTP server
      kind: mcp
      note: Start Toolbox with a tools.yaml file, then point the client at its /mcp endpoint.
      steps:
        - run: ./toolbox --config "tools.yaml"
          note: Then use the URL http://127.0.0.1:5000/mcp, or /mcp/{toolset_name} for one toolset.
server:
  name: toolbox-postgres
  command: npx
  args: ["-y", "@toolbox-sdk/server", "--prebuilt=postgres", "--stdio"]
  url: http://127.0.0.1:5000/mcp
tools:
  - name: list_tables
    description: Lists the tables in the connected database.
  - name: execute_sql
    description: Runs a SQL statement against the connected database.
---

MCP Toolbox for Databases connects an agent to a database. With `--prebuilt` it exposes generic tools for schema discovery and SQL. With a `tools.yaml` file you define narrow, parameterized tools instead, which is safer for production data.

Prefer custom tools with fixed statements for production. The prebuilt `execute_sql` runs any statement the database user can run, so use a read-only database user while exploring.
