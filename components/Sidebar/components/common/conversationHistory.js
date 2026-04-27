import { useState, useEffect } from "react";
import {
  History,
  Trash2,
  Search,
  Plus,
  MoreHorizontal,
  Edit3,
  Check,
  X,
  Clock,
  MessageSquare,
  AlertCircle,
  ChevronRight,
  FolderOpen,
} from "lucide-react";
import {
  getConversationHistory,
  getConversationById,
  deleteConversation,
  clearConversationHistory,
  updateConversationTitle,
  searchConversations,
  saveConversation,
} from "../../../public/storage";
import { Toast } from "./statusComponents";

const formatDate = (timestamp) => {
  const date = new Date(timestamp);
  const now = new Date();
  const diff = now - date;

  if (diff < 60000) return "刚刚";
  if (diff < 3600000) return `${Math.floor(diff / 60000)}分钟前`;
  if (diff < 86400000) return `${Math.floor(diff / 3600000)}小时前`;
  if (diff < 604800000) return `${Math.floor(diff / 86400000)}天前`;

  return date.toLocaleDateString("zh-CN", {
    month: "short",
    day: "numeric",
  });
};

const getPreviewText = (messages) => {
  if (!messages || messages.length === 0) return "暂无内容";

  const firstUserMessage = messages.find((m) => m.role === "user");
  const lastAssistantMessage = [...messages]
    .reverse()
    .find((m) => m.role === "assistant");

  if (firstUserMessage) {
    return firstUserMessage.content.slice(0, 50) + (firstUserMessage.content.length > 50 ? "..." : "");
  }

  return "新对话";
};

export const ConversationHistoryPanel = ({
  onSelectConversation,
  onNewConversation,
  currentConversationId,
}) => {
  const [conversations, setConversations] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredConversations, setFilteredConversations] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [editingTitle, setEditingTitle] = useState("");
  const [contextMenuId, setContextMenuId] = useState(null);
  const [toast, setToast] = useState(null);
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  const showToast = (type, title, message) => {
    setToast({ type, title, message });
    setTimeout(() => setToast(null), 3000);
  };

  useEffect(() => {
    loadConversations();
  }, []);

  useEffect(() => {
    if (searchQuery.trim()) {
      const filtered = conversations.filter((c) => {
        const lowerQuery = searchQuery.toLowerCase();
        if (c.title?.toLowerCase().includes(lowerQuery)) return true;
        if (c.messages?.some((m) => m.content?.toLowerCase().includes(lowerQuery)))
          return true;
        if (c.tags?.some((t) => t.toLowerCase().includes(lowerQuery))) return true;
        return false;
      });
      setFilteredConversations(filtered);
    } else {
      setFilteredConversations(conversations);
    }
  }, [searchQuery, conversations]);

  const loadConversations = async () => {
    setIsLoading(true);
    try {
      const history = await getConversationHistory();
      setConversations(history);
      setFilteredConversations(history);
    } catch (error) {
      console.error("加载对话历史失败:", error);
      showToast("error", "加载失败", error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteConversation(id);
      setConversations((prev) => prev.filter((c) => c.id !== id));
      setContextMenuId(null);
      showToast("success", "删除成功", "对话已删除");
    } catch (error) {
      console.error("删除对话失败:", error);
      showToast("error", "删除失败", error.message);
    }
  };

  const handleClearAll = async () => {
    try {
      await clearConversationHistory();
      setConversations([]);
      setFilteredConversations([]);
      setShowClearConfirm(false);
      showToast("success", "清空成功", "所有对话历史已清空");
    } catch (error) {
      console.error("清空历史失败:", error);
      showToast("error", "清空失败", error.message);
    }
  };

  const handleStartEdit = (conversation) => {
    setEditingId(conversation.id);
    setEditingTitle(conversation.title || "");
    setContextMenuId(null);
  };

  const handleSaveEdit = async () => {
    if (!editingId) return;

    try {
      await updateConversationTitle(editingId, editingTitle);
      setConversations((prev) =>
        prev.map((c) =>
          c.id === editingId ? { ...c, title: editingTitle, updatedAt: Date.now() } : c
        )
      );
      setEditingId(null);
      setEditingTitle("");
      showToast("success", "更新成功", "标题已更新");
    } catch (error) {
      console.error("更新标题失败:", error);
      showToast("error", "更新失败", error.message);
    }
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditingTitle("");
  };

  return (
    <div className="flex flex-col h-full bg-gray-50">
      {toast && (
        <Toast
          type={toast.type}
          title={toast.title}
          message={toast.message}
          onClose={() => setToast(null)}
        />
      )}

      <div className="p-4 bg-white border-b border-gray-200">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-gray-900 flex items-center gap-2">
            <History className="w-4 h-4" />
            对话历史
          </h3>
          <div className="flex items-center gap-2">
            {conversations.length > 0 && (
              <button
                onClick={() => setShowClearConfirm(true)}
                className="text-xs text-gray-500 hover:text-red-600 transition-colors"
              >
                清空全部
              </button>
            )}
            <button
              onClick={onNewConversation}
              className="flex items-center gap-1 px-2 py-1 text-xs font-medium text-indigo-600 bg-indigo-50 rounded-lg hover:bg-indigo-100 transition-colors"
            >
              <Plus className="w-3 h-3" />
              新建
            </button>
          </div>
        </div>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="搜索对话..."
            className="w-full pl-10 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
          />
        </div>
      </div>

      {showClearConfirm && (
        <div className="absolute inset-0 bg-black/50 z-50 flex items-center justify-center">
          <div className="bg-white rounded-xl p-6 mx-4 max-w-sm w-full shadow-xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center">
                <AlertCircle className="w-5 h-5 text-red-600" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-900">确认清空</h4>
                <p className="text-sm text-gray-500">此操作不可撤销</p>
              </div>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setShowClearConfirm(false)}
                className="flex-1 px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
              >
                取消
              </button>
              <button
                onClick={handleClearAll}
                className="flex-1 px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-lg hover:bg-red-500 transition-colors"
              >
                确认清空
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="flex-1 overflow-y-auto">
        {isLoading ? (
          <div className="flex items-center justify-center h-full">
            <div className="flex flex-col items-center gap-2">
              <div className="w-6 h-6 animate-spin rounded-full border-2 border-indigo-500 border-t-transparent" />
              <span className="text-sm text-gray-500">加载中...</span>
            </div>
          </div>
        ) : filteredConversations.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full px-4">
            <FolderOpen className="w-12 h-12 text-gray-300 mb-3" />
            <p className="text-sm text-gray-500 text-center">
              {searchQuery ? "未找到匹配的对话" : "暂无对话历史"}
            </p>
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {filteredConversations.map((conversation) => (
              <div
                key={conversation.id}
                className={`relative group ${currentConversationId === conversation.id ? "bg-indigo-50" : "hover:bg-gray-100"} transition-colors`}
              >
                <button
                  onClick={() => onSelectConversation?.(conversation)}
                  className="w-full text-left p-4"
                >
                  {editingId === conversation.id ? (
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={editingTitle}
                        onChange={(e) => setEditingTitle(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") handleSaveEdit();
                          if (e.key === "Escape") handleCancelEdit();
                        }}
                        className="flex-1 px-2 py-1 text-sm border border-indigo-500 rounded focus:ring-2 focus:ring-indigo-500 outline-none"
                        autoFocus
                      />
                      <button
                        onClick={handleSaveEdit}
                        className="p-1 text-green-600 hover:bg-green-50 rounded"
                      >
                        <Check className="w-4 h-4" />
                      </button>
                      <button
                        onClick={handleCancelEdit}
                        className="p-1 text-gray-500 hover:bg-gray-100 rounded"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <>
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex-1 min-w-0">
                          <h4 className="text-sm font-medium text-gray-900 truncate">
                            {conversation.title || "新对话"}
                          </h4>
                          <p className="mt-1 text-xs text-gray-500 line-clamp-2">
                            {getPreviewText(conversation.messages)}
                          </p>
                          <div className="mt-2 flex items-center gap-3 text-xs text-gray-400">
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {formatDate(conversation.updatedAt || conversation.createdAt)}
                            </span>
                            {conversation.model && (
                              <span className="flex items-center gap-1">
                                <MessageSquare className="w-3 h-3" />
                                {conversation.model}
                              </span>
                            )}
                            {conversation.messages?.length > 0 && (
                              <span>{conversation.messages.length} 条消息</span>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleStartEdit(conversation);
                            }}
                            className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-200 rounded transition-colors"
                            title="重命名"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setContextMenuId(
                                contextMenuId === conversation.id ? null : conversation.id
                              );
                            }}
                            className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-200 rounded transition-colors"
                            title="更多"
                          >
                            <MoreHorizontal className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        {currentConversationId === conversation.id && (
                          <ChevronRight className="w-4 h-4 text-indigo-500 flex-shrink-0" />
                        )}
                      </div>
                    </>
                  )}
                </button>

                {contextMenuId === conversation.id && (
                  <div className="absolute right-4 top-full mt-1 w-36 bg-white border border-gray-200 rounded-lg shadow-lg z-10 overflow-hidden">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleStartEdit(conversation);
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                    >
                      <Edit3 className="w-4 h-4" />
                      重命名
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDelete(conversation.id);
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                      删除
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export const ConversationSaver = ({
  conversationId,
  messages,
  model,
  modelProvider,
  onSave,
}) => {
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async () => {
    if (!messages || messages.length === 0) return;

    setIsSaving(true);
    try {
      const firstUserMessage = messages.find((m) => m.role === "user");
      const title = firstUserMessage?.content?.slice(0, 50) || "新对话";

      const savedConversation = await saveConversation({
        id: conversationId,
        title: title,
        messages: messages,
        model: model,
        modelProvider: modelProvider,
      });

      onSave?.(savedConversation);
    } catch (error) {
      console.error("保存对话失败:", error);
    } finally {
      setIsSaving(false);
    }
  };

  useEffect(() => {
    if (messages && messages.length > 0) {
      handleSave();
    }
  }, [messages]);

  return null;
};
