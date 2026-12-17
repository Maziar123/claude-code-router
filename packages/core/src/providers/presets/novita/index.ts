import { defaultProviderAccountConfig, type ProviderPreset } from "@ccr/core/providers/presets/types";

export const novitaProviderPreset: ProviderPreset = {
  account: defaultProviderAccountConfig,
  aliases: ["novita", "novita ai", "novita.ai"],
  endpoints: [
    {
      baseUrl: "https://api.novita.ai/openai/v1",
      label: "OpenAI",
      protocols: ["openai_responses", "openai_chat_completions"]
    },
    {
      baseUrl: "https://api.novita.ai/anthropic",
      label: "Anthropic",
      protocols: ["anthropic_messages"]
    }
  ],
  id: "novita",
  name: "Novita",
  websiteUrl: "https://novita.ai/"
};
