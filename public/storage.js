export async function setItem(key, value) {
  return new Promise((resolve, reject) => {
    chrome.storage.local.set({ [key]: value }, () => {
      if (chrome.runtime.lastError) {
        console.error("Chrome存储错误:", chrome.runtime.lastError);
        reject(chrome.runtime.lastError);
      } else {
        resolve();
      }
    });
  });
}

export async function getItem(key) {
  return new Promise((resolve, reject) => {
    chrome.storage.local.get([key], (result) => {
      if (chrome.runtime.lastError) {
        reject(chrome.runtime.lastError);
      } else {
        resolve(result[key]);
      }
    });
  });
}

export async function getDeepSeekApiKey() {
  const apiKey = await getItem("deepSeekApiKey");
  return apiKey || "";
}

export async function setDeepSeekApiKey(apiKey) {
  return setItem("deepSeekApiKey", apiKey);
}

export const setOpenAiUrl = (url) => {
  return setItem("openAiUrl", url);
};

export const getOpenAiUrl = () => {
  return getItem("openAiUrl");
};

export async function setOpenaiApiKey(apiKey) {
  return setItem("openaiApiKey", apiKey);
}

export async function getOpenaiApiKey() {
  const apiKey = await getItem("openaiApiKey");
  return apiKey || "";
}

export async function setOllamaConfig(url, apiKey) {
  return setItem("ollamaConfig", { url, apiKey });
}

export async function getOllamaConfig() {
  const config = await getItem("ollamaConfig");
  return config || {};
}

export async function setLmstudioConfig(url, apiKey) {
  return setItem("lmstudioConfig", { url, apiKey });
}

export async function getLmstudioConfig() {
  const config = await getItem("lmstudioConfig");
  return config || {};
}

export async function setOllamaModels(models) {
  const formattedModels = models.reduce((acc, model) => {
    const key = model.name;
    acc[key] = {
      id: model.name,
      provider: "ollama",
      supportsImage: false,
      details: model.details || {},
      size: model.size,
      modified_at: model.modified_at,
    };
    return acc;
  }, {});

  return setItem("ollamaModels", formattedModels);
}

export async function getOllamaModels() {
  const models = await getItem("ollamaModels");
  return models || {};
}

export async function setCustomModelIds(modelIds) {
  return setItem("customModelIds", modelIds);
}

export async function getCustomModelIds() {
  const modelIds = await getItem("customModelIds");
  return modelIds || [];
}

export async function setCustomApiKey(modelId, apiKey) {
  return setItem(`customApiKey_${modelId}`, apiKey);
}

export const setCustomConfig = async (url, apiKey) => {
  return setItem("customConfig", { url, apiKey });
};

export const getCustomConfig = async () => {
  const config = await getItem("customConfig");
  return config || {};
};

export async function setCustomModels(models) {
  const formattedModels = models.reduce((acc, modelId) => {
    acc[modelId] = {
      id: modelId,
      provider: "custom",
      supportsImage: false,
    };
    return acc;
  }, {});

  return setItem("customModels", formattedModels);
}

export async function getCustomModels() {
  const models = await getItem("customModels");
  return models || {};
}

export async function setLmstudioModels(models) {
  const formattedModels = models.data.reduce((acc, model) => {
    const key = model.id;
    acc[key] = {
      id: model.id,
      provider: "lmstudio",
      supportsImage: false,
      details: {
        object: model.object,
        owned_by: model.owned_by,
      },
    };
    return acc;
  }, {});

  return setItem("lmstudioModels", formattedModels);
}

export async function getLmstudioModels() {
  const models = await getItem("lmstudioModels");
  return models || {};
}

export async function setSearchSourceStorage(source) {
  return setItem("searchSource", source);
}

export async function getSearchSourceStorage() {
  const source = await getItem("searchSource");
  return source || "https://www.bing.com/search?q=";
}

export async function setCurrentSearchSource(source) {
  return setItem("currentSearchSource", source);
}

export async function getCurrentSearchSource() {
  return getItem("currentSearchSource");
}

export async function setGetPageCount(count) {
  const currentCount = await getGetPageCount();
  const newCount = Number(currentCount || 0) + Number(count || 0);
  return setItem("getPageCount", newCount);
}

export async function getGetPageCount() {
  const count = await getItem("getPageCount");
  return count || 0;
}

export async function removeGetPageCount() {
  return setItem("getPageCount", null);
}

export async function setModelAndUrlConig() {
  return setItem("isModelConfig", true);
}

export async function getModelAndUrlConig() {
  const isModelConfig = await getItem("isModelConfig");
  return isModelConfig || false;
}

export async function setQwenConfig(url, apiKey) {
  return setItem("qwenConfig", { url, apiKey });
}

export async function getQwenConfig() {
  const config = await getItem("qwenConfig");
  return config || {};
}

export async function setDoubaoConfig(url, apiKey) {
  return setItem("doubaoConfig", { url, apiKey });
}

export async function getDoubaoConfig() {
  const config = await getItem("doubaoConfig");
  return config || {};
}

export async function setErnieConfig(url, apiKey) {
  return setItem("ernieConfig", { url, apiKey });
}

export async function getErnieConfig() {
  const config = await getItem("ernieConfig");
  return config || {};
}

export async function setGlmConfig(url, apiKey) {
  return setItem("glmConfig", { url, apiKey });
}

export async function getGlmConfig() {
  const config = await getItem("glmConfig");
  return config || {};
}

export async function getUnifiedModelConfigs() {
  const [
    deepseekConfig,
    openaiConfig,
    ollamaConfig,
    lmstudioConfig,
    customConfig,
    qwenConfig,
    doubaoConfig,
    ernieConfig,
    glmConfig,
  ] = await Promise.all([
    { apiKey: await getDeepSeekApiKey() },
    { apiKey: await getOpenaiApiKey(), url: await getOpenAiUrl() },
    getOllamaConfig(),
    getLmstudioConfig(),
    getCustomConfig(),
    getQwenConfig(),
    getDoubaoConfig(),
    getErnieConfig(),
    getGlmConfig(),
  ]);

  return {
    deepseek: deepseekConfig,
    openai: openaiConfig,
    ollama: {
      url: ollamaConfig.url || "http://localhost:11434",
      apiKey: ollamaConfig.apiKey || "",
    },
    lmstudio: {
      url: lmstudioConfig.url || "http://localhost:1234",
      apiKey: lmstudioConfig.apiKey || "",
    },
    custom: {
      url: customConfig.url || "",
      apiKey: customConfig.apiKey || "",
    },
    qwen: {
      url: qwenConfig.url || "https://dashscope.aliyuncs.com/compatible-mode/v1",
      apiKey: qwenConfig.apiKey || "",
    },
    doubao: {
      url: doubaoConfig.url || "https://ark.cn-beijing.volces.com/api/v3",
      apiKey: doubaoConfig.apiKey || "",
    },
    ernie: {
      url: ernieConfig.url || "https://aip.baidubce.com/rpc/2.0/ai_custom/v1/wenxinworkshop",
      apiKey: ernieConfig.apiKey || "",
    },
    glm: {
      url: glmConfig.url || "https://open.bigmodel.cn/api/paas/v4",
      apiKey: glmConfig.apiKey || "",
    },
  };
}

export const CONVERSATION_HISTORY_KEY = "conversationHistory";
export const MAX_HISTORY_ITEMS = 50;

export async function saveConversation(conversation) {
  try {
    const history = await getConversationHistory();
    const newConversation = {
      id: conversation.id || Date.now().toString(),
      title: conversation.title || "新对话",
      messages: conversation.messages || [],
      model: conversation.model || "",
      modelProvider: conversation.modelProvider || "",
      createdAt: conversation.createdAt || Date.now(),
      updatedAt: Date.now(),
      tags: conversation.tags || [],
      metadata: conversation.metadata || {},
    };

    const existingIndex = history.findIndex((c) => c.id === newConversation.id);
    if (existingIndex >= 0) {
      history[existingIndex] = newConversation;
    } else {
      history.unshift(newConversation);
    }

    if (history.length > MAX_HISTORY_ITEMS) {
      history.splice(MAX_HISTORY_ITEMS);
    }

    await setItem(CONVERSATION_HISTORY_KEY, history);
    return newConversation;
  } catch (error) {
    console.error("保存对话失败:", error);
    throw error;
  }
}

export async function getConversationHistory() {
  try {
    const history = await getItem(CONVERSATION_HISTORY_KEY);
    return Array.isArray(history) ? history : [];
  } catch (error) {
    console.error("获取对话历史失败:", error);
    return [];
  }
}

export async function getConversationById(id) {
  try {
    const history = await getConversationHistory();
    return history.find((c) => c.id === id) || null;
  } catch (error) {
    console.error("获取对话失败:", error);
    return null;
  }
}

export async function deleteConversation(id) {
  try {
    const history = await getConversationHistory();
    const filteredHistory = history.filter((c) => c.id !== id);
    await setItem(CONVERSATION_HISTORY_KEY, filteredHistory);
    return true;
  } catch (error) {
    console.error("删除对话失败:", error);
    throw error;
  }
}

export async function clearConversationHistory() {
  try {
    await setItem(CONVERSATION_HISTORY_KEY, []);
    return true;
  } catch (error) {
    console.error("清空对话历史失败:", error);
    throw error;
  }
}

export async function updateConversationTitle(id, title) {
  try {
    const history = await getConversationHistory();
    const index = history.findIndex((c) => c.id === id);
    if (index >= 0) {
      history[index].title = title;
      history[index].updatedAt = Date.now();
      await setItem(CONVERSATION_HISTORY_KEY, history);
      return history[index];
    }
    return null;
  } catch (error) {
    console.error("更新对话标题失败:", error);
    throw error;
  }
}

export async function searchConversations(keyword) {
  try {
    const history = await getConversationHistory();
    if (!keyword) return history;
    
    const lowerKeyword = keyword.toLowerCase();
    return history.filter((c) => {
      if (c.title?.toLowerCase().includes(lowerKeyword)) return true;
      if (c.messages?.some((m) => m.content?.toLowerCase().includes(lowerKeyword))) return true;
      if (c.tags?.some((t) => t.toLowerCase().includes(lowerKeyword))) return true;
      return false;
    });
  } catch (error) {
    console.error("搜索对话失败:", error);
    return [];
  }
}
