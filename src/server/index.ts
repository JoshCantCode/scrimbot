import { createServer } from 'node:http';

export function startServer(port: number = 4444) {
  createServer((req, res) => {
    const url = new URL(req.url ?? '/', 'http://localhost');
    if (url.pathname !== '/' && url.pathname !== '/callback') {
      return void res.writeHead(404).end();
    }

    const code = url.searchParams.get('code');
    if (!code) return void res.writeHead(400).end('No code in the URL.');

    // make sure the code is safe
    const safe = code.replace(/[^A-Za-z0-9._~-]/g, '');

    // silly html
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' }).end(
      `<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1">
       <body style="font-family:sans-serif;max-width:32rem;margin:3rem auto;padding:0 1rem">
       <h2>Almost done</h2>
       <p>Copy this code, go back to Discord and run <b>/link-finish</b>:</p>
       <pre style="padding:1rem;background:#eee;overflow:auto;user-select:all">${safe}</pre>`
    );
  }).listen(port, '0.0.0.0', () => console.log(`OAuth callback page on :${port}`));
}
