/**
 * docker-hub-sdk · sovereign wrapper for Docker Hub
 * DevOps
 *
 * Auto-generated from target docs · 2026-07-09
 * generic HTTP client
 *
 * Docs (upstream): https://docs.docker.com/reference/api/
 * Homepage: https://hub.docker.com
 */

export class DockerHub {
  constructor({ apiKey, baseURL = 'https://hub.docker.com', headers = {} } = {}) {
    this.apiKey = apiKey;
    this.baseURL = baseURL;
    this.headers = {
      
      
      ...headers
    };
  }

  /** Not yet implemented — this API's OpenAPI spec was not machine-parseable. Use fetch() directly against https://docs.docker.com/reference/api/. */
  async request(path, opts = {}) {
    const res = await fetch(this.baseURL + path, { ...opts, headers: { ...this.headers, ...opts.headers } });
    if (!res.ok) throw new Error('docker-hub ' + res.status);
    return res.json();
  }
}

export default DockerHub;

// Metadata
export const meta = {
  "name": "Docker Hub",
  "category": "DevOps",
  "homepage": "https://hub.docker.com",
  "docs_url": "https://docs.docker.com/reference/api/",
  "endpoints_count": 0
};
