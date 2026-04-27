import { useState } from "react";
import {
  getDeepSeekApiKey,
  getOpenaiApiKey,
  getOllamaConfig,
  getCustomConfig,
  getLmstudioConfig,
  getOpenAiUrl,
  getQwenConfig,
  getDoubaoConfig,
  getErnieConfig,
  getGlmConfig,
} from "../../../public/storage";

const useSeetingHandler = () => {
  const [settings, setSettings] = useState({
    deepseek: {
      baseUrl: "https://api.deepseek.com",
      apiKey: "",
    },
    openai: {
      baseUrl: "https://api.openai.com",
      apiKey: "",
    },
    ollama: {
      baseUrl: "http://localhost:11434",
      apiKey: "",
    },
    lmstudio: {
      baseUrl: "http://localhost:1234",
      apiKey: "",
    },
    custom: {
      baseUrl: "",
      apiKey: "",
    },
    qwen: {
      baseUrl: "https://dashscope.aliyuncs.com/compatible-mode/v1",
      apiKey: "",
    },
    doubao: {
      baseUrl: "https://ark.cn-beijing.volces.com/api/v3",
      apiKey: "",
    },
    ernie: {
      baseUrl: "https://aip.baidubce.com/rpc/2.0/ai_custom/v1/wenxinworkshop",
      apiKey: "",
    },
    glm: {
      baseUrl: "https://open.bigmodel.cn/api/paas/v4",
      apiKey: "",
    },
  });

  const fetchDeepSeekConfig = async () => {
    try {
      const configs = await Promise.all([
        getDeepSeekApiKey(),
        getOpenaiApiKey(),
        getOllamaConfig(),
        getLmstudioConfig(),
        getCustomConfig(),
        getOpenAiUrl(),
        getQwenConfig(),
        getDoubaoConfig(),
        getErnieConfig(),
        getGlmConfig(),
      ]);
      const [
        deepSeekApiKey,
        openaiApiKey,
        ollamaConfig,
        lmstudioConfig,
        customConfig,
        openaiUrl,
        qwenConfig,
        doubaoConfig,
        ernieConfig,
        glmConfig,
      ] = configs;

      setSettings((prev) => ({
        deepseek: {
          baseUrl: "https://api.deepseek.com" || "",
          apiKey: deepSeekApiKey || "",
        },
        openai: {
          baseUrl: openaiUrl || "https://api.openai.com",
          apiKey: openaiApiKey || "",
        },
        ollama: {
          baseUrl: ollamaConfig.url || "http://localhost:11434",
          apiKey: ollamaConfig.apiKey || "",
        },
        lmstudio: {
          baseUrl: lmstudioConfig.url || "http://localhost:1234",
          apiKey: lmstudioConfig.apiKey || "",
        },
        custom: {
          baseUrl: customConfig.url || "",
          apiKey: customConfig.apiKey || "",
        },
        qwen: {
          baseUrl: qwenConfig.url || "https://dashscope.aliyuncs.com/compatible-mode/v1",
          apiKey: qwenConfig.apiKey || "",
        },
        doubao: {
          baseUrl: doubaoConfig.url || "https://ark.cn-beijing.volces.com/api/v3",
          apiKey: doubaoConfig.apiKey || "",
        },
        ernie: {
          baseUrl: ernieConfig.url || "https://aip.baidubce.com/rpc/2.0/ai_custom/v1/wenxinworkshop",
          apiKey: ernieConfig.apiKey || "",
        },
        glm: {
          baseUrl: glmConfig.url || "https://open.bigmodel.cn/api/paas/v4",
          apiKey: glmConfig.apiKey || "",
        },
      }));
    } catch (error) {
      console.error("获取模型配置失败:", error);
    }
  };

  return { settings, setSettings, fetchDeepSeekConfig };
};

export { useSeetingHandler };
