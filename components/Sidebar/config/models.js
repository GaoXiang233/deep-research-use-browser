export const AI_MODELS = {
  "Deepseek-R1": {
    id: "Deepseek-R1",
    provider: "super2brain",
    supportsImage: false,
  },
  "Deepseek-V3": {
    id: "Deepseek-V3",
    provider: "super2brain",
    supportsImage: false,
  },
  "ERNIE-Speed-128K": {
    id: "ERNIE-Speed-128K",
    provider: "super2brain",
    supportsImage: false,
  },
  "ERNIE-4.0-8K-Latest": {
    id: "ERNIE-4.0-8K-Latest",
    provider: "super2brain",
    supportsImage: false,
  },
  "glm-4-32k": {
    id: "glm-4-32k",
    provider: "super2brain",
    supportsImage: false,
  },
  "glm-4v": {
    id: "glm-4v",
    provider: "super2brain",
    supportsImage: true,
  },
  "qwen-max": {
    id: "qwen-max",
    provider: "super2brain",
    supportsImage: false,
  },
  "qwen-turbo": {
    id: "qwen-turbo",
    provider: "super2brain",
    supportsImage: false,
  },
  "Doubao-pro-128k": {
    id: "Doubao-pro-128k",
    provider: "super2brain",
    supportsImage: false,
  },
  "Doubao-lite-128k": {
    id: "Doubao-lite-128k",
    provider: "super2brain",
    supportsImage: false,
  },
  "gpt-4o": {
    id: "gpt-4o",
    provider: "super2brain",
    supportsImage: true,
  },
  "gpt-4o-mini": {
    id: "gpt-4o-mini",
    provider: "super2brain",
    supportsImage: true,
  },
  "gpt-4.5-preview": {
    id: "gpt-4.5-preview",
    provider: "super2brain",
    supportsImage: true,
  },
  "gpt-4.5-preview-2025-02-27": {
    id: "gpt-4.5-preview-2025-02-27",
    provider: "super2brain",
    supportsImage: true,
  },
  "claude-3-7-sonnet": {
    id: "claude-3-7-sonnet-20250219",
    provider: "super2brain",
    supportsImage: false,
  },
  "claude-3-7-sonnet-thinking": {
    id: "claude-3-7-sonnet-thinking",
    provider: "super2brain",
    supportsImage: false,
  },
  "claude-3.5-sonnet": {
    id: "claude-3.5-sonnet",
    provider: "super2brain",
    supportsImage: false,
    
  },
  "claude-3-opus": {
    id: "claude-3-opus",
    provider: "super2brain",
    supportsImage: false,
  },

  "grok-3": {
    id: "grok-3",
    provider: "super2brain",
    supportsImage: true,
  },
};

export const deepseekModel = {
  "DeepSeek-V3": {
    id: "DeepSeek-V3",
    provider: "deepseek",
    supportsImage: false,
  },
  "DeepSeek-R1": {
    id: "DeepSeek-R1",
    provider: "deepseek",
    supportsImage: false,
  },
};

export const claudeModel = {
  "claude-3-opus": {
    id: "claude-3-opus",
    provider: "claude",
    supportsImage: false,
  },
  "claude-3.5-sonnet": {
    id: "claude-3.5-sonnet",
    provider: "claude",
    supportsImage: false,
  },
};

export const openaiModel = {
  "gpt-4o-mini": {
    id: "gpt-4o-mini",
    provider: "openai",
    supportsImage: true,
  },
  "gpt-4o": {
    id: "gpt-4o",
    provider: "openai",
    supportsImage: true,
  },
};

export const super2brainModel = {
  "gpt-4o-mini": {
    id: "gpt-4o-mini",
    provider: "openai",
    supportsImage: true,
  },
  "gpt-4o": {
    id: "gpt-4o",
    provider: "openai",
    supportsImage: true,
  },
  "gpt-4": {
    id: "gpt-4",
    provider: "openai",
    supportsImage: true,
  },
  "gpt-3.5-turbo": {
    id: "gpt-3.5-turbo",
    provider: "openai",
    supportsImage: false,
  },
};

export const qwenModel = {
  "qwen-max": {
    id: "qwen-max",
    provider: "qwen",
    supportsImage: false,
    description: "通义千问大模型，适合复杂任务",
  },
  "qwen-plus": {
    id: "qwen-plus",
    provider: "qwen",
    supportsImage: false,
    description: "通义千问增强版，性能均衡",
  },
  "qwen-turbo": {
    id: "qwen-turbo",
    provider: "qwen",
    supportsImage: false,
    description: "通义千问快速版，响应迅速",
  },
  "qwen-long": {
    id: "qwen-long",
    provider: "qwen",
    supportsImage: false,
    description: "通义千问长文本版本",
  },
  "qwen-72b-chat": {
    id: "qwen-72b-chat",
    provider: "qwen",
    supportsImage: false,
    description: "通义千问72B对话模型",
  },
  "qwen-vl-plus": {
    id: "qwen-vl-plus",
    provider: "qwen",
    supportsImage: true,
    description: "通义千问多模态模型",
  },
};

export const doubaoModel = {
  "Doubao-pro-128k": {
    id: "Doubao-pro-128k",
    provider: "doubao",
    supportsImage: false,
    description: "豆包专业版，128K上下文",
  },
  "Doubao-lite-128k": {
    id: "Doubao-lite-128k",
    provider: "doubao",
    supportsImage: false,
    description: "豆包轻量版，128K上下文",
  },
  "Doubao-seed-1.8": {
    id: "Doubao-seed-1.8",
    provider: "doubao",
    supportsImage: false,
    description: "豆包Seed 1.8模型",
  },
  "Doubao-pro-32k": {
    id: "Doubao-pro-32k",
    provider: "doubao",
    supportsImage: false,
    description: "豆包专业版，32K上下文",
  },
  "Doubao-vision": {
    id: "Doubao-vision",
    provider: "doubao",
    supportsImage: true,
    description: "豆包多模态视觉模型",
  },
};

export const ernieModel = {
  "ERNIE-4.0-8K-Latest": {
    id: "ERNIE-4.0-8K-Latest",
    provider: "ernie",
    supportsImage: false,
    description: "文心一言4.0，最新版本",
  },
  "ERNIE-3.5-8K": {
    id: "ERNIE-3.5-8K",
    provider: "ernie",
    supportsImage: false,
    description: "文心一言3.5",
  },
  "ERNIE-Speed-128K": {
    id: "ERNIE-Speed-128K",
    provider: "ernie",
    supportsImage: false,
    description: "文心一言快速版，128K上下文",
  },
  "ERNIE-ViL-2.0": {
    id: "ERNIE-ViL-2.0",
    provider: "ernie",
    supportsImage: true,
    description: "文心一言多模态模型",
  },
};

export const glmModel = {
  "glm-4-32k": {
    id: "glm-4-32k",
    provider: "glm",
    supportsImage: false,
    description: "智谱清言GLM-4，32K上下文",
  },
  "glm-4v": {
    id: "glm-4v",
    provider: "glm",
    supportsImage: true,
    description: "智谱清言多模态模型",
  },
  "glm-3-turbo": {
    id: "glm-3-turbo",
    provider: "glm",
    supportsImage: false,
    description: "智谱清言GLM-3 Turbo",
  },
  "glm-4-flash": {
    id: "glm-4-flash",
    provider: "glm",
    supportsImage: false,
    description: "智谱清言GLM-4 Flash快速版",
  },
};

export const AI_MODELS2 = {
  "Deepseek-R1": {
    id: "Deepseek-R1",
    provider: "super2brain",
    supportsImage: false,
  },
  "Deepseek-V3": {
    id: "Deepseek-V3",
    provider: "super2brain",
    supportsImage: false,
  },
  "ERNIE-Speed-128K": {
    id: "ERNIE-Speed-128K",
    provider: "super2brain",
    supportsImage: false,
  },
  "ERNIE-4.0-8K-Latest": {
    id: "ERNIE-4.0-8K-Latest",
    provider: "super2brain",
    supportsImage: false,
  },
  "glm-4-32k": {
    id: "glm-4-32k",
    provider: "super2brain",
    supportsImage: false,
  },
  "glm-4v": {
    id: "glm-4v",
    provider: "super2brain",
    supportsImage: true,
  },
  "qwen-72b": {
    id: "qwen-72b",
    provider: "super2brain",
    supportsImage: false,
  },
  "Doubao-pro-128k": {
    id: "Doubao-pro-128k",
    provider: "super2brain",
    supportsImage: false,
  },
  "Doubao-lite-128k": {
    id: "Doubao-lite-128k",
    provider: "super2brain",
    supportsImage: false,
  },
  "qwen-max": {
    id: "qwen-max",
    provider: "super2brain",
    supportsImage: false,
  },
  "qwen-turbo": {
    id: "qwen-turbo",
    provider: "super2brain",
    supportsImage: false,
  },
  "Doubao-pro-128k": {
    id: "Doubao-pro-128k",
    provider: "super2brain",
    supportsImage: false,
  },
  "Doubao-lite-128k": {
    id: "Doubao-lite-128k",
    provider: "super2brain",
    supportsImage: false,
  },
  "claude-3.5-sonnet": {
    id: "claude-3.5-sonnet",
    provider: "super2brain",
    supportsImage: false,
  },
  "claude-3-opus": {
    id: "claude-3-opus",
    provider: "super2brain",
    supportsImage: false,
  },
  "gpt-4o": {
    id: "gpt-4o",
    provider: "super2brain",
    supportsImage: true,
  },
  "gpt-4o-mini": {
    id: "gpt-4o-mini",
    provider: "super2brain",
    supportsImage: true,
  },
};
