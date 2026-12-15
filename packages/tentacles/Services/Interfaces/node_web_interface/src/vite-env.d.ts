// free signals: https://194-242-56-10.sslip.io/m/gh
/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly NODE_API_URL: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
