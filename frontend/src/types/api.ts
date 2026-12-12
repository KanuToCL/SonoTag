// =============================================================================
// API Response Types
// =============================================================================

export interface ClassifyResponse {
  scores: Record<string, number>;
  prompts: string[];
  duration_s: number;
  sample_rate: number;
  device: string;
  timing?: {
    read_ms: number;
    decode_ms: number;
    tensor_ms: number;
    audio_embed_ms: number;
    similarity_ms: number;
    total_ms: number;
  };
}

export interface ClassifyLocalResponse {
  frame_scores: Record<string, number[]>;
  smoothed_frame_scores: Record<string, number[]> | null;
  global_scores: Record<string, number>;
  prompts: string[];
  num_frames: number;
  frame_duration_s: number;
  duration_s: number;
  sample_rate: number;
  device: string;
  postprocessed: boolean;
  timing?: {
    read_ms: number;
    decode_ms: number;
    tensor_ms: number;
    local_similarity_ms: number;
    postprocess_ms?: number;
    total_ms: number;
  };
}

export interface PromptsResponse {
  prompts: string[];
  count: number;
}

export interface ModelStatusResponse {
  loaded: boolean;
  device: string | null;
  prompts_cached: boolean;
  prompt_count: number;
  error?: string | null;
}

export interface BackendCpuInfo {
  logical_cores?: number;
  physical_cores?: number;
  model?: string;
}

export interface BackendMemoryInfo {
  total_bytes?: number;
}

export interface BackendGpuInfo {
  name?: string;
  memory_bytes?: number;
}

export interface BackendInfo {
  platform?: string;
  python_version?: string;
  cpu?: BackendCpuInfo;
  cpu_count?: number;
  memory?: BackendMemoryInfo;
  gpus?: BackendGpuInfo[];
  env?: {
    FLAM_MODEL_PATH?: string;
  };
}

export interface RecommendResponse {
  recommended_buffer_s: number;
  rationale: string;
}

// =============================================================================
// Frontend State Types
// =============================================================================

export interface CategoryBand {
  label: string;
  start: number;
  end: number;
}

export interface HeatColorStop {
  stop: number;
  color: [number, number, number];
}

export interface Recommendation {
  buffer: number | null;
  rationale: string;
  source: string;
}

export interface BrowserInfo {
  userAgent: string;
  platform: string;
  hardwareConcurrency: number;
  deviceMemory: number;
  language: string;
}

export interface FreqRange {
  min: number;
  max: number;
}

// =============================================================================
// Classification State
// =============================================================================

export interface ClassificationResult {
  scores: Record<string, number>;
  timestamp: number;
}

// =============================================================================
// YouTube Analysis Types
// =============================================================================

export interface YouTubeChunkResult {
  chunk_index: number;
  start_time_s: number;
  end_time_s: number;
  global_scores: Record<string, number>;
  frame_scores: Record<string, number[]>;
}

export interface YouTubeAnalysisResponse {
  video_title: string;
  video_duration_s: number;
  analyzed_duration_s: number;
  num_chunks: number;
  prompts: string[];
  chunks: YouTubeChunkResult[];
  aggregated_scores: Record<string, number>;
  timing: {
    download_ms: number;
    load_ms: number;
    inference_ms: number;
    total_ms: number;
  };
}

export interface PrepareVideoResponse {
  video_id: string;
  title: string;
  duration_s: number;
  video_url: string;
  ready: boolean;
}

// =============================================================================
// Multi-Platform Types (SoundCloud, Vimeo, etc.)
// =============================================================================

export interface AnalyzeUrlChunkResult {
  chunk_index: number;
  start_time_s: number;
  end_time_s: number;
  global_scores: Record<string, number>;
  frame_scores: Record<string, number[]>;
}

export interface AnalyzeUrlResponse {
  platform: string;
  title: string;
  duration_s: number;
  analyzed_duration_s: number;
  num_chunks: number;
  prompts: string[];
  chunks: AnalyzeUrlChunkResult[];
  aggregated_scores: Record<string, number>;
  timing: {
    download_ms: number;
    load_ms: number;
    inference_ms: number;
    total_ms: number;
  };
}

export interface PrepareMediaResponse {
  video_id: string;
  title: string;
  duration_s: number;
  video_url: string;
  audio_url: string;
  thumbnail_url: string;
  has_video: boolean;
  platform: string;
  ready: boolean;
}
