/**
 * docker-hub-sdk TypeScript declarations
 */
export interface DockerHubOptions {
  apiKey?: string;
  baseURL?: string;
  headers?: Record<string, string>;
}

export class DockerHub {
  constructor(options?: DockerHubOptions);
  request(path: string, opts?: RequestInit): Promise<any>;
}

export default DockerHub;

export const meta: {
  name: string;
  category: string;
  homepage: string;
  docs_url: string;
  endpoints_count: number;
};
