import type { EmbeddingProvider, EmbeddingProviderOptions } from "./embeddings.js";
import { createSubsystemLogger } from "../logging/subsystem.js";
export const log = createSubsystemLogger("ollama");

export type OllamaEmbeddingClient = {
  model: string;
};

export const DEFAULT_OLLAMA_EMBEDDING_MODEL = "qwen3-embedding";

export function normalizeOllamaModel(model: string): string {
  const trimmed = model.trim();
  if (!trimmed) return DEFAULT_OLLAMA_EMBEDDING_MODEL;
  if (trimmed.startsWith("ollama/")) return trimmed.slice("ollama/".length);
  return trimmed;
}

export async function createOllamaEmbeddingProvider(
  options: EmbeddingProviderOptions,
): Promise<{ provider: EmbeddingProvider; client: OllamaEmbeddingClient }> {
  const client = await resolveOllamaEmbeddingClient(options);

  const embed = async (input: string[]): Promise<number[][]> => {
    if (input.length === 0) return [];
    const ollama = await import("ollama");
    const response = await ollama.default.embed({
      model: client.model,
      input,
    });
    return response.embeddings;
  };

  return {
    provider: {
      id: "ollama",
      model: client.model,
      embedQuery: async (text) => {
        const [vec] = await embed([text]);
        return vec ?? [];
      },
      embedBatch: embed,
    },
    client,
  };
}

export async function resolveOllamaEmbeddingClient(
  options: EmbeddingProviderOptions,
): Promise<OllamaEmbeddingClient> {
  const model = normalizeOllamaModel(options.model);
  return { model };
}
