---
name: Figma
vendor: Figma
category: developer-tools
summary: "Figma's remote MCP server that turns designs into code and writes generated frames, components and diagrams back into Figma. Useful for moving between a design file and its implementation in the same session."
tags: [figma, design, design-to-code, design-systems]
added: 2026-12-16
tier: reliable
trust: official
transports: [http]
auth: oauth
endpoint: https://mcp.figma.com/mcp
docs: https://developers.figma.com/docs/figma-mcp-server/
setup:
  requires: A Figma account. Write tools depend on your seat type and work best with Figma's skills installed in your client. Standard rate limits apply.
  docs: https://developers.figma.com/docs/figma-mcp-server/remote-server-installation/
  methods:
    - id: claude-code
      label: Claude Code
      kind: mcp
      note: Opens a browser window to sign in with Figma the first time a tool runs.
      steps:
        - run: 'claude mcp add --transport http figma https://mcp.figma.com/mcp'
    - id: json-config
      label: JSON config
      kind: mcp
      note: For any client that reads an mcpServers block. Sign-in happens through OAuth in the client.
      steps:
        - run: '{"mcpServers":{"figma":{"type":"http","url":"https://mcp.figma.com/mcp"}}}'
server:
  name: figma
  url: https://mcp.figma.com/mcp
tools:
  - name: get_design_context
    description: Gets React and Tailwind code and design context for a selected Figma layer.
  - name: get_metadata
    description: Returns a lightweight XML outline of a selection, with layer IDs, names and sizes.
  - name: get_variable_defs
    description: Lists the variables and styles used in a selection, such as colors and spacing.
  - name: get_screenshot
    description: Takes a screenshot of a Figma selection so the agent can see the layout.
  - name: get_code_connect_map
    description: Returns Code Connect mappings that link Figma components to code components.
  - name: get_comments
    description: Reads comment threads on a Figma file, page or layer.
  - name: download_assets
    description: Downloads up to 20 nodes as PNG, JPG, SVG or PDF with temporary URLs.
  - name: search_design_system
    description: Searches libraries for components, variables and styles.
  - name: use_figma
    description: Creates, edits and inspects content in Figma files. Works best with a Figma skill.
  - name: generate_diagram
    description: Generates a FigJam diagram from a description or Mermaid syntax.
  - name: whoami
    description: Returns the signed-in Figma account, its plans and seat types.
---

The Figma MCP server gives an agent the design context it needs to build a screen that matches the file. It reads layers, variables and components from a selection, and can write new frames, diagrams and variables back to Figma when the client has write access.

Read tools work on any file you can view. Write tools need a paid seat and work best with Figma's skills, which tell the agent the right workflow for each file type.
