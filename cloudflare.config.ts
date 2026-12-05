import type { CloudflareConfig } from "cf/config";

export default {
  worker: {
    name: "zhuangqihui-christmas-tree",
    compatibilityDate: "2026-12-05",
    observability: {
      enabled: true,
      traces: {
        enabled: true,
      },
    },
  },
} satisfies CloudflareConfig;
