import { useState } from "react";
import {
  Download,
  Copy,
  FileText,
  FileJson,
  Check,
  MoreHorizontal,
  FileDown,
} from "lucide-react";
import {
  exportContent,
  copyToClipboard,
  generateResearchReport,
  EXPORT_FORMATS,
} from "../../core/exportUtils";
import { StatusBadge, Toast } from "../common/statusComponents";

export const ExportButton = ({
  content,
  metadata = {},
  onExport,
  onError,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [exportingFormat, setExportingFormat] = useState(null);
  const [toast, setToast] = useState(null);

  const showToast = (type, title, message) => {
    setToast({ type, title, message });
    setTimeout(() => setToast(null), 3000);
  };

  const handleExport = async (format) => {
    setExportingFormat(format);
    setIsOpen(false);

    try {
      const result = await exportContent(content, format, metadata);

      if (result.success) {
        showToast("success", "导出成功", `文件已保存: ${result.fileName}`);
        onExport?.({ format, fileName: result.fileName });
      } else {
        throw new Error(result.error);
      }
    } catch (error) {
      console.error("导出失败:", error);
      showToast("error", "导出失败", error.message);
      onError?.(error);
    } finally {
      setExportingFormat(null);
    }
  };

  return (
    <div className="relative">
      {toast && (
        <Toast
          type={toast.type}
          title={toast.title}
          message={toast.message}
          onClose={() => setToast(null)}
        />
      )}

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="inline-flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 hover:border-gray-400 transition-all shadow-sm"
      >
        <Download className="w-4 h-4" />
        <span>导出</span>
        <MoreHorizontal className="w-4 h-4" />
      </button>

      {isOpen && (
        <div className="absolute top-full right-0 mt-2 w-48 bg-white border border-gray-200 rounded-xl shadow-lg z-50 overflow-hidden">
          <div className="py-1">
            {Object.values(EXPORT_FORMATS).map((format) => (
              <button
                key={format.id}
                onClick={() => handleExport(format.id)}
                disabled={exportingFormat === format.id}
                className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {exportingFormat === format.id ? (
                  <div className="w-4 h-4 animate-spin rounded-full border-2 border-indigo-500 border-t-transparent" />
                ) : (
                  <FileDown className="w-4 h-4 text-gray-500" />
                )}
                <span className="flex-1 text-left">{format.name}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export const CopyButton = ({ content, onCopy, onError }) => {
  const [copied, setCopied] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = (type, title, message) => {
    setToast({ type, title, message });
    setTimeout(() => setToast(null), 3000);
  };

  const handleCopy = async () => {
    try {
      const result = await copyToClipboard(content);

      if (result.success) {
        setCopied(true);
        showToast("success", "复制成功", "内容已复制到剪贴板");
        onCopy?.();
        setTimeout(() => setCopied(false), 2000);
      } else {
        throw new Error(result.error);
      }
    } catch (error) {
      console.error("复制失败:", error);
      showToast("error", "复制失败", error.message);
      onError?.(error);
    }
  };

  return (
    <div className="relative">
      {toast && (
        <Toast
          type={toast.type}
          title={toast.title}
          message={toast.message}
          onClose={() => setToast(null)}
        />
      )}

      <button
        onClick={handleCopy}
        className={`inline-flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-lg transition-all shadow-sm ${copied ? "bg-green-50 text-green-700 border border-green-200" : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50 hover:border-gray-400"}`}
      >
        {copied ? (
          <>
            <Check className="w-4 h-4" />
            <span>已复制</span>
          </>
        ) : (
          <>
            <Copy className="w-4 h-4" />
            <span>复制</span>
          </>
        )}
      </button>
    </div>
  );
};

export const GenerateReportButton = ({
  conversation,
  model,
  apiKey,
  baseUrl,
  onGenerate,
  onError,
}) => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [status, setStatus] = useState("");
  const [toast, setToast] = useState(null);

  const showToast = (type, title, message) => {
    setToast({ type, title, message });
    setTimeout(() => setToast(null), 3000);
  };

  const handleGenerate = async () => {
    if (!conversation || !conversation.messages?.length) {
      showToast("warning", "无法生成", "没有可用的对话内容");
      return;
    }

    setIsGenerating(true);
    setStatus("准备生成报告...");

    try {
      const result = await generateResearchReport(
        conversation,
        model,
        apiKey,
        baseUrl,
        (statusMessage) => setStatus(statusMessage)
      );

      if (result.success) {
        showToast("success", "报告生成成功", "研究报告已生成");
        onGenerate?.(result.report);
      } else {
        throw new Error(result.error);
      }
    } catch (error) {
      console.error("生成报告失败:", error);
      showToast("error", "生成失败", error.message);
      onError?.(error);
    } finally {
      setIsGenerating(false);
      setStatus("");
    }
  };

  return (
    <div className="relative">
      {toast && (
        <Toast
          type={toast.type}
          title={toast.title}
          message={toast.message}
          onClose={() => setToast(null)}
        />
      )}

      <button
        onClick={handleGenerate}
        disabled={isGenerating}
        className={`inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-all shadow-sm ${isGenerating ? "bg-gray-100 text-gray-500 cursor-not-allowed" : "bg-indigo-600 text-white hover:bg-indigo-500 active:bg-indigo-700"}`}
      >
        {isGenerating ? (
          <>
            <div className="w-4 h-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
            <span>{status}</span>
          </>
        ) : (
          <>
            <FileText className="w-4 h-4" />
            <span>生成研究报告</span>
          </>
        )}
      </button>
    </div>
  );
};

export const ActionToolbar = ({
  content,
  metadata = {},
  conversation,
  model,
  apiKey,
  baseUrl,
  onExport,
  onCopy,
  onGenerateReport,
  onError,
}) => {
  return (
    <div className="flex items-center gap-2 flex-wrap">
      <CopyButton
        content={content}
        onCopy={onCopy}
        onError={onError}
      />
      <ExportButton
        content={content}
        metadata={metadata}
        onExport={onExport}
        onError={onError}
      />
      {conversation && (
        <GenerateReportButton
          conversation={conversation}
          model={model}
          apiKey={apiKey}
          baseUrl={baseUrl}
          onGenerate={onGenerateReport}
          onError={onError}
        />
      )}
    </div>
  );
};
