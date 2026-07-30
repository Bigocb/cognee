import { CogneeInstance } from "@/modules/instances/types";

// Open-source stub — the SaaS version persists these per-tenant on the
// backend. The local/OSS backend has no such endpoint, so this falls back to
// localStorage only: loadPipelineSettings never hits the network (always
// resolves null, letting callers keep whatever's in storage) and
// savePipelineSettings just writes locally instead of erroring on a 404.
export interface PipelineSettings {
  chunkSize: number;
  chunksPerBatch: number;
  topK: number;
  includeReferences: boolean;
}

export const DEFAULT_PIPELINE_SETTINGS: PipelineSettings = {
  chunkSize: 1024,
  chunksPerBatch: 10,
  topK: 10,
  includeReferences: true,
};

const STORAGE_KEY = "cognee_pipeline_settings";

export function getPipelineSettingsFromStorage(): PipelineSettings {
  if (typeof window === "undefined") return { ...DEFAULT_PIPELINE_SETTINGS };
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_PIPELINE_SETTINGS };
    return { ...DEFAULT_PIPELINE_SETTINGS, ...JSON.parse(raw) };
  } catch {
    return { ...DEFAULT_PIPELINE_SETTINGS };
  }
}

export function storePipelineSettingsLocally(settings: PipelineSettings): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
}

export async function loadPipelineSettings(
  _cogniInstance: CogneeInstance,
): Promise<PipelineSettings | null> {
  return null;
}

export async function savePipelineSettings(
  _cogniInstance: CogneeInstance,
  settings: PipelineSettings,
): Promise<void> {
  storePipelineSettingsLocally(settings);
}
