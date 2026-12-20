---
name: Datadog
vendor: Datadog
category: developer-tools
summary: "Datadog's remote MCP server for querying logs, APM traces, monitors, incidents and on-call schedules from an AI agent. Useful for investigating production issues from the editor without switching to the Datadog dashboard."
tags: [datadog, observability, logs, incidents]
added: 2026-12-16
tier: emerging
trust: official
transports: [http]
auth: oauth
endpoint: https://mcp.datadoghq.com/v1/mcp
docs: https://docs.datadoghq.com/mcp_server/
setup:
  requires: A Datadog account on the US1 site. Other sites use their own endpoint, and the US1-FED and US2-FED government sites are not supported.
  docs: https://docs.datadoghq.com/mcp_server/setup.md
  methods:
    - id: claude-code
      label: Claude Code
      kind: mcp
      note: Signs in through OAuth on first use. Add a toolsets query to the URL to load fewer tools.
      steps:
        - run: 'claude mcp add --transport http datadog-mcp https://mcp.datadoghq.com/v1/mcp'
    - id: json-config
      label: JSON config
      kind: mcp
      note: For any client that reads an mcpServers block. Use a Personal or Service Access Token header instead of OAuth for CI.
      steps:
        - run: '{"mcpServers":{"datadog":{"type":"http","url":"https://mcp.datadoghq.com/v1/mcp"}}}'
server:
  name: datadog
  url: https://mcp.datadoghq.com/v1/mcp
tools:
  - name: search_datadog_logs
    description: Searches logs with a Datadog log query.
  - name: search_datadog_spans
    description: Searches APM spans to find slow or failing requests.
  - name: get_faulty_change_status
    description: Checks whether a service deployment introduced errors or degradations.
  - name: get_signals_for_scope
    description: Retrieves Watchdog stories and monitor alert history for one service.
  - name: apm_query_trace
    description: Queries APM traces for a service, environment and time window.
  - name: get_datadog_database_recommendations
    description: Lists live database recommendations for a database, table or query.
  - name: list_oncall_schedules
    description: Lists On-Call schedules, optionally filtered by team or name.
  - name: get_oncall_schedule_responders
    description: Returns who is on call for a schedule now or at another time.
  - name: create_oncall_page
    description: Pages an On-Call team. Notifies real people, so confirm the target first.
  - name: read_datadog_documentation
    description: Reads a Datadog documentation page from a docs.datadoghq.com URL.
---

The Datadog MCP server lets an agent investigate production from the same place it writes code: it can search logs and traces, check whether a deployment caused new errors, and look up who is on call. Most tools are read-only and sit in the default core toolset.

Enable only the toolsets you need with the toolsets query parameter, or use omit_tools to remove write tools. Write tools, such as creating a page or a monitor, need matching Datadog permissions and organization-level MCP Write Access.
