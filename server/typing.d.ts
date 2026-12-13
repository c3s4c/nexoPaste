/// <reference types="@cloudflare/workers-types" />

// Type definitions for Cloudflare Workers bindings in Nitro
declare module 'nitro' {
  interface Env {
    // D1 Database binding
    DB: D1Database;
    // Environment variables
    BASE_URL: string;
    SHORT_URL: string;
    ENVIRONMENT: string;
  }
}

declare module 'h3' {
  interface H3EventContext {
    cloudflare: {
      env: {
        DB: D1Database;
        BASE_URL: string;
        SHORT_URL: string;
        ENVIRONMENT: string;
      };
      context: ExecutionContext;
      cf?: IncomingRequestCfProperties;
    };
  }
}

export {};
