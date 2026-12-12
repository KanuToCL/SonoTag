// Re-export all types from the new modular location for backwards compatibility
export type {
  ClassifyResponse,
  ClassifyLocalResponse,
  PromptsResponse,
  ModelStatusResponse,
  BackendCpuInfo,
  BackendMemoryInfo,
  BackendGpuInfo,
  BackendInfo,
  RecommendResponse,
  CategoryBand,
  HeatColorStop,
  Recommendation,
  BrowserInfo,
  FreqRange,
  ClassificationResult,
  YouTubeChunkResult,
  YouTubeAnalysisResponse,
  PrepareVideoResponse,
  AnalyzeUrlChunkResult,
  AnalyzeUrlResponse,
  PrepareMediaResponse,
} from "./types/api";

export type { PermissionState, MonitoringStatus } from "./types/app";
