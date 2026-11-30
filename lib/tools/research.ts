import { tool } from "ai";
import { z } from "zod";

export const researchTools = {
  searchWeb: tool({
    description: "Web を検索して関連ページのスニペットを取得する",
    inputSchema: z.object({ query: z.string(), maxResults: z.number().default(5) }),
    execute: async ({ query, maxResults }) => {
      const res = await fetch("https://api.tavily.com/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          api_key: process.env.TAVILY_API_KEY,
          query,
          max_results: maxResults,
        }),
      });
      if (!res.ok) throw new Error("search failed");
      return await res.json();
    },
  }),
};