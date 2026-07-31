import { cp, mkdir, rm, copyFile, writeFile } from 'node:fs/promises';

await rm('.open-next', { recursive: true, force: true });
await mkdir('.open-next/assets', { recursive: true });
await cp('dist', '.open-next/assets', { recursive: true });
await copyFile('.openai/hosting.json', '.open-next/assets/.openai-hosting.json');
await writeFile('.open-next/worker.js', `
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    let response = await env.ASSETS.fetch(request);
    if (response.status === 404 && !url.pathname.includes('.')) {
      const home = new Request(new URL('/index.html', url), request);
      response = await env.ASSETS.fetch(home);
    }
    return response;
  }
};
`);
