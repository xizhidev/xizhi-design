const demos = {
  drawio: {
    url: 'https://mcp.draw.io/mcp',
    tool: 'create_diagram',
    uri: 'ui://drawio/mcp-app.html',
    args: { mermaid: 'flowchart LR\n  A[Request] --> B[Validate] --> C[Respond]' },
  },
  excalidraw: {
    url: 'https://mcp.excalidraw.com/mcp',
    tool: 'create_view',
    uri: 'ui://excalidraw/mcp-app.html',
    args: { elements: JSON.stringify([
      { type: 'rectangle', x: 80, y: 80, width: 200, height: 105, strokeColor: '#1971c2',
        backgroundColor: '#d0ebff', fillStyle: 'solid', label: { text: 'MCP App', fontSize: 24 } },
    ]) },
  },
};

async function loadDemo(demo) {
  const signal = AbortSignal.timeout(20000);
  const headers = new Headers({
    'content-type': 'application/json',
    accept: 'application/json, text/event-stream',
  });
  let id = 0;
  async function rpc(method, params, notify = false) {
    const requestId = notify ? undefined : ++id;
    const response = await fetch(demo.url, {
      method: 'POST', headers, signal, redirect: 'error',
      body: JSON.stringify({ jsonrpc: '2.0', id: requestId, method, params }),
    });
    if (!response.ok) throw new Error(`MCP server returned HTTP ${response.status}`);
    const sessionId = response.headers.get('mcp-session-id');
    if (sessionId) headers.set('mcp-session-id', sessionId);
    const body = await response.text();
    if (notify) return;
    const data = response.headers.get('content-type')?.includes('text/event-stream')
      ? body.split(/\r?\n/).filter(line => line.startsWith('data:')).map(line => JSON.parse(line.slice(5)))
      : [JSON.parse(body)];
    const reply = data.find(message => message.id === requestId);
    if (!reply || reply.error) throw new Error('The MCP server did not return a successful result.');
    return reply.result;
  }

  const initialized = await rpc('initialize', {
    protocolVersion: '2025-03-26',
    clientInfo: { name: 'Yuniverse Design Storybook', version: '1.0.0' },
    capabilities: { extensions: { 'io.modelcontextprotocol/ui': { mimeTypes: ['text/html;profile=mcp-app'] } } },
  });
  headers.set('mcp-protocol-version', initialized.protocolVersion);
  try {
    await rpc('notifications/initialized', {}, true);
    const resource = await rpc('resources/read', { uri: demo.uri });
    const result = await rpc('tools/call', { name: demo.tool, arguments: demo.args });
    const view = resource.contents?.find(item => item.uri === demo.uri && typeof item.text === 'string');
    if (!view || !view.mimeType?.startsWith('text/html') || result.isError) {
      throw new Error('The MCP server did not return a displayable app.');
    }
    return { html: view.text, csp: view._meta?.ui?.csp, args: demo.args, result };
  } finally {
    if (headers.has('mcp-session-id')) {
      await fetch(demo.url, { method: 'DELETE', headers, signal, redirect: 'error' }).catch(() => {});
    }
  }
}

module.exports = async (request, response, next) => {
  const match = /^\/__storybook_mcp_apps\/(drawio|excalidraw)$/.exec(request.url);
  if (!match || request.method !== 'POST') return next();

  // This endpoint only executes fixed public examples and never accepts credentials, URLs or tool inputs.
  response.setHeader('Content-Type', 'application/json; charset=utf-8');
  response.setHeader('Cache-Control', 'no-store');
  try {
    response.end(JSON.stringify(await loadDemo(demos[match[1]])));
  } catch (error) {
    response.statusCode = 502;
    response.end(JSON.stringify({ error: error instanceof Error ? error.message : 'MCP demo unavailable' }));
  }
};
