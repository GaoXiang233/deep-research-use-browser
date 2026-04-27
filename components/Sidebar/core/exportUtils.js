export const EXPORT_FORMATS = {
  TXT: {
    id: "txt",
    name: "纯文本 (TXT)",
    extension: "txt",
    mimeType: "text/plain",
    icon: "FileText",
  },
  MD: {
    id: "md",
    name: "Markdown (MD)",
    extension: "md",
    mimeType: "text/markdown",
    icon: "Markdown",
  },
  PDF: {
    id: "pdf",
    name: "PDF文档",
    extension: "pdf",
    mimeType: "application/pdf",
    icon: "FileJson",
  },
};

const generateFileName = (title, extension) => {
  const timestamp = new Date()
    .toISOString()
    .replace(/[:.]/g, "-")
    .slice(0, 19);
  const safeTitle = title
    .replace(/[^\w\u4e00-\u9fa5\s-]/g, "")
    .replace(/\s+/g, "-")
    .slice(0, 50);
  return `${safeTitle || "research-report"}_${timestamp}.${extension}`;
};

const convertToPlainText = (content, metadata = {}) => {
  let text = "";

  if (metadata.title) {
    text += `${metadata.title}\n`;
    text += `${"=".repeat(metadata.title.length)}\n\n`;
  }

  if (metadata.url) {
    text += `来源: ${metadata.url}\n`;
  }
  if (metadata.model) {
    text += `模型: ${metadata.model}\n`;
  }
  if (metadata.createdAt) {
    text += `生成时间: ${new Date(metadata.createdAt).toLocaleString("zh-CN")}\n`;
  }
  text += "\n";
  text += `${"-".repeat(50)}\n\n`;

  text += content
    .replace(/^### (.*$)/gm, "\n【$1】\n")
    .replace(/^## (.*$)/gm, "\n【$1】\n")
    .replace(/^# (.*$)/gm, "\n【$1】\n")
    .replace(/\*\*(.*?)\*\*/g, "$1")
    .replace(/\*(.*?)\*/g, "$1")
    .replace(/`{3}[\s\S]*?`{3}/g, "[代码块]")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/!\[.*?\]\(.*?\)/g, "[图片]")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/^\s*[-*+]\s/gm, "• ")
    .replace(/^\s*(\d+)\.\s/gm, "$1. ");

  return text;
};

const convertToMarkdown = (content, metadata = {}) => {
  let md = "";

  if (metadata.title) {
    md += `# ${metadata.title}\n\n`;
  }

  md += "---\n\n";

  if (metadata.url) {
    md += `- **来源**: ${metadata.url}\n`;
  }
  if (metadata.model) {
    md += `- **模型**: ${metadata.model}\n`;
  }
  if (metadata.mode) {
    md += `- **分析模式**: ${metadata.mode}\n`;
  }
  if (metadata.createdAt) {
    md += `- **生成时间**: ${new Date(metadata.createdAt).toLocaleString("zh-CN")}\n`;
  }

  md += "\n---\n\n";

  md += content;

  return md;
};

const downloadFile = (content, fileName, mimeType) => {
  try {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    return true;
  } catch (error) {
    console.error("下载文件失败:", error);
    throw error;
  }
};

export const exportAsText = (content, metadata = {}) => {
  try {
    const textContent = convertToPlainText(content, metadata);
    const fileName = generateFileName(metadata.title || "research", "txt");
    downloadFile(textContent, fileName, "text/plain;charset=utf-8");
    return {
      success: true,
      fileName,
      format: "txt",
    };
  } catch (error) {
    console.error("导出TXT失败:", error);
    return {
      success: false,
      error: error.message,
      format: "txt",
    };
  }
};

export const exportAsMarkdown = (content, metadata = {}) => {
  try {
    const mdContent = convertToMarkdown(content, metadata);
    const fileName = generateFileName(metadata.title || "research", "md");
    downloadFile(mdContent, fileName, "text/markdown;charset=utf-8");
    return {
      success: true,
      fileName,
      format: "md",
    };
  } catch (error) {
    console.error("导出MD失败:", error);
    return {
      success: false,
      error: error.message,
      format: "md",
    };
  }
};

export const exportAsPDF = async (content, metadata = {}) => {
  try {
    const { jsPDF } = await import("jspdf");
    const { default: html2canvas } = await import("html2canvas");

    const tempDiv = document.createElement("div");
    tempDiv.innerHTML = `
      <div style="padding: 40px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 800px;">
        ${metadata.title ? `<h1 style="font-size: 24px; margin-bottom: 20px; color: #1a1a1a;">${metadata.title}</h1>` : ""}
        <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 20px 0;" />
        <div style="font-size: 12px; color: #6b7280; margin-bottom: 20px;">
          ${metadata.url ? `<p><strong>来源:</strong> ${metadata.url}</p>` : ""}
          ${metadata.model ? `<p><strong>模型:</strong> ${metadata.model}</p>` : ""}
          ${metadata.createdAt ? `<p><strong>生成时间:</strong> ${new Date(metadata.createdAt).toLocaleString("zh-CN")}</p>` : ""}
        </div>
        <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 20px 0;" />
        <div style="font-size: 14px; line-height: 1.8; color: #374151;">
          ${content.replace(/\n/g, "<br>")}
        </div>
      </div>
    `;

    document.body.appendChild(tempDiv);

    const canvas = await html2canvas(tempDiv, {
      scale: 2,
      useCORS: true,
      logging: false,
    });

    document.body.removeChild(tempDiv);

    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF({
      orientation: "portrait",
      unit: "mm",
      format: "a4",
    });

    const imgWidth = 210;
    const pageHeight = 297;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;
    let heightLeft = imgHeight;
    let position = 0;

    pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
    heightLeft -= pageHeight;

    while (heightLeft >= 0) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;
    }

    const fileName = generateFileName(metadata.title || "research", "pdf");
    pdf.save(fileName);

    return {
      success: true,
      fileName,
      format: "pdf",
    };
  } catch (error) {
    console.error("导出PDF失败:", error);
    return {
      success: false,
      error: error.message,
      format: "pdf",
    };
  }
};

export const copyToClipboard = async (content) => {
  try {
    await navigator.clipboard.writeText(content);
    return {
      success: true,
      message: "已复制到剪贴板",
    };
  } catch (error) {
    console.error("复制到剪贴板失败:", error);
    
    try {
      const textArea = document.createElement("textarea");
      textArea.value = content;
      textArea.style.position = "fixed";
      textArea.style.left = "-999999px";
      textArea.style.top = "-999999px";
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      document.execCommand("copy");
      textArea.remove();
      
      return {
        success: true,
        message: "已复制到剪贴板",
      };
    } catch (fallbackError) {
      return {
        success: false,
        error: fallbackError.message || "复制失败",
      };
    }
  }
};

export const exportContent = async (content, format, metadata = {}) => {
  switch (format.toLowerCase()) {
    case "txt":
      return exportAsText(content, metadata);
    case "md":
      return exportAsMarkdown(content, metadata);
    case "pdf":
      return await exportAsPDF(content, metadata);
    default:
      return {
        success: false,
        error: `不支持的导出格式: ${format}`,
      };
  }
};

export const generateResearchReport = async (
  conversation,
  model,
  apiKey,
  baseUrl,
  onStatusUpdate
) => {
  try {
    if (onStatusUpdate) {
      onStatusUpdate("开始生成研究报告...");
    }

    const { callOpenaiWithRetry } = await import("./callAi");

    const messagesSummary = conversation.messages
      .map((msg) => {
        if (msg.role === "user") {
          return `用户问题: ${msg.content}`;
        } else {
          return `AI回答: ${msg.content}`;
        }
      })
      .join("\n\n");

    const prompt = `请基于以下对话内容，生成一份结构化的研究报告。

对话内容：
${messagesSummary}

要求：
1. 生成一份完整的研究报告，包含以下结构：
   - 执行摘要（Executive Summary）
   - 研究背景与问题陈述
   - 核心发现与关键洞察
   - 详细分析内容
   - 结论与建议
   - 参考资料（如有）

2. 报告要求：
   - 语言专业、正式
   - 逻辑清晰、层次分明
   - 数据准确、引用规范
   - 建议具有可操作性

3. 格式要求：
   - 使用Markdown格式
   - 适当使用标题层级
   - 使用列表和表格整理信息
   - 突出关键信息

请开始生成研究报告：`;

    const messages = [
      {
        role: "system",
        content:
          "你是一位专业的研究分析师和报告撰写专家。擅长将零散的对话和信息整合成结构化、专业的研究报告。你的报告应该具有高度的可读性、逻辑性和专业性。",
      },
      {
        role: "user",
        content: prompt,
      },
    ];

    if (onStatusUpdate) {
      onStatusUpdate("正在调用AI模型生成报告...");
    }

    const reportContent = await callOpenaiWithRetry(messages, model, apiKey, baseUrl);

    if (onStatusUpdate) {
      onStatusUpdate("研究报告生成完成");
    }

    const report = {
      id: `report_${Date.now()}`,
      title: conversation.title || "研究报告",
      content: reportContent,
      sourceConversationId: conversation.id,
      model: model,
      createdAt: Date.now(),
      metadata: {
        messageCount: conversation.messages?.length || 0,
        originalQuery: conversation.messages?.[0]?.content || "",
      },
    };

    return {
      success: true,
      report,
    };
  } catch (error) {
    console.error("生成研究报告失败:", error);
    return {
      success: false,
      error: error.message,
    };
  }
};
