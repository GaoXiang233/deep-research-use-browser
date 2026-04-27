import { Loader2, AlertCircle, CheckCircle, XCircle, RefreshCw, Clock } from "lucide-react";

export const LoadingSpinner = ({ size = "md", className = "" }) => {
  const sizeClasses = {
    sm: "w-4 h-4",
    md: "w-6 h-6",
    lg: "w-8 h-8",
    xl: "w-12 h-12",
  };

  return (
    <Loader2
      className={`${sizeClasses[size]} animate-spin text-indigo-500 ${className}`}
    />
  );
};

export const LoadingOverlay = ({ message = "加载中...", children }) => {
  return (
    <div className="fixed inset-0 bg-white/80 backdrop-blur-sm z-50 flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <LoadingSpinner size="xl" />
        {message && (
          <p className="text-sm text-gray-600 animate-pulse">{message}</p>
        )}
        {children}
      </div>
    </div>
  );
};

export const StatusBadge = ({ type, message, className = "" }) => {
  const configs = {
    success: {
      icon: CheckCircle,
      bgClass: "bg-green-50",
      textClass: "text-green-700",
      iconClass: "text-green-500",
    },
    error: {
      icon: XCircle,
      bgClass: "bg-red-50",
      textClass: "text-red-700",
      iconClass: "text-red-500",
    },
    warning: {
      icon: AlertCircle,
      bgClass: "bg-amber-50",
      textClass: "text-amber-700",
      iconClass: "text-amber-500",
    },
    info: {
      icon: AlertCircle,
      bgClass: "bg-blue-50",
      textClass: "text-blue-700",
      iconClass: "text-blue-500",
    },
    loading: {
      icon: Loader2,
      bgClass: "bg-indigo-50",
      textClass: "text-indigo-700",
      iconClass: "text-indigo-500",
    },
  };

  const config = configs[type] || configs.info;
  const Icon = config.icon;

  return (
    <div
      className={`inline-flex items-center gap-2 px-3 py-2 rounded-lg ${config.bgClass} ${className}`}
    >
      <Icon
        className={`w-4 h-4 ${config.iconClass} ${type === "loading" ? "animate-spin" : ""}`}
      />
      <span className={`text-sm font-medium ${config.textClass}`}>{message}</span>
    </div>
  );
};

export const ErrorMessage = ({ title, message, onRetry, retryCount = 0, maxRetries = 3 }) => {
  return (
    <div className="bg-red-50 border border-red-200 rounded-xl p-4">
      <div className="flex items-start gap-3">
        <XCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
        <div className="flex-1 min-w-0">
          <h4 className="text-sm font-medium text-red-800">{title || "出错了"}</h4>
          {message && (
            <p className="mt-1 text-sm text-red-600 break-words">{message}</p>
          )}
          {onRetry && retryCount < maxRetries && (
            <button
              onClick={onRetry}
              className="mt-3 inline-flex items-center gap-1.5 text-sm text-red-600 hover:text-red-700 font-medium"
            >
              <RefreshCw className="w-4 h-4" />
              重试 ({retryCount + 1}/{maxRetries})
            </button>
          )}
          {retryCount >= maxRetries && (
            <p className="mt-3 text-xs text-red-500">
              已达最大重试次数，请检查网络连接或稍后重试
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export const SuccessMessage = ({ title, message, onDismiss }) => {
  return (
    <div className="bg-green-50 border border-green-200 rounded-xl p-4">
      <div className="flex items-start gap-3">
        <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
        <div className="flex-1 min-w-0">
          <h4 className="text-sm font-medium text-green-800">{title || "操作成功"}</h4>
          {message && (
            <p className="mt-1 text-sm text-green-600 break-words">{message}</p>
          )}
          {onDismiss && (
            <button
              onClick={onDismiss}
              className="mt-2 text-sm text-green-600 hover:text-green-700 font-medium"
            >
              关闭
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export const TimeoutIndicator = ({
  timeoutMs,
  elapsedMs,
  onTimeout,
  onExtend,
}) => {
  const progress = Math.min((elapsedMs / timeoutMs) * 100, 100);
  const remainingMs = Math.max(timeoutMs - elapsedMs, 0);
  const remainingSeconds = Math.ceil(remainingMs / 1000);

  const isWarning = progress > 70;
  const isCritical = progress > 90;

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-4">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <Clock
            className={`w-4 h-4 ${isCritical ? "text-red-500" : isWarning ? "text-amber-500" : "text-gray-500"}`}
          />
          <span className="text-sm font-medium text-gray-700">请求超时</span>
        </div>
        <span
          className={`text-sm font-mono ${isCritical ? "text-red-600" : isWarning ? "text-amber-600" : "text-gray-600"}`}
        >
          {remainingSeconds}s
        </span>
      </div>

      <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-1000 ${isCritical ? "bg-red-500" : isWarning ? "bg-amber-500" : "bg-indigo-500"}`}
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="mt-3 flex items-center justify-between">
        <span className="text-xs text-gray-500">
          {isCritical ? "即将超时..." : isWarning ? "时间紧张..." : "进行中"}
        </span>
        {onExtend && (
          <button
            onClick={onExtend}
            className="text-xs text-indigo-600 hover:text-indigo-700 font-medium"
          >
            延长超时时间
          </button>
        )}
      </div>
    </div>
  );
};

export const ProgressSteps = ({ steps, currentStep, onStepClick }) => {
  return (
    <div className="flex items-center justify-between w-full">
      {steps.map((step, index) => {
        const isCompleted = index < currentStep;
        const isActive = index === currentStep;
        const isPending = index > currentStep;

        return (
          <div key={index} className="flex items-center">
            <div
              onClick={() => isCompleted && onStepClick?.(index)}
              className={`flex items-center justify-center w-8 h-8 rounded-full text-sm font-medium transition-all ${isCompleted ? "bg-green-500 text-white cursor-pointer hover:bg-green-600" : isActive ? "bg-indigo-500 text-white ring-4 ring-indigo-100" : "bg-gray-200 text-gray-500"}`}
            >
              {isCompleted ? (
                <CheckCircle className="w-5 h-5" />
              ) : (
                index + 1
              )}
            </div>
            {step.label && (
              <span
                className={`ml-2 text-sm hidden sm:block ${isActive ? "text-indigo-700 font-medium" : isCompleted ? "text-green-700" : "text-gray-500"}`}
              >
                {step.label}
              </span>
            )}
            {index < steps.length - 1 && (
              <div
                className={`mx-2 h-0.5 w-8 sm:w-16 ${isCompleted ? "bg-green-500" : "bg-gray-200"}`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
};

export const Toast = ({
  type = "info",
  title,
  message,
  onClose,
  autoClose = true,
  duration = 3000,
}) => {
  const configs = {
    success: {
      icon: CheckCircle,
      bgClass: "bg-green-500",
      iconClass: "text-white",
    },
    error: {
      icon: XCircle,
      bgClass: "bg-red-500",
      iconClass: "text-white",
    },
    warning: {
      icon: AlertCircle,
      bgClass: "bg-amber-500",
      iconClass: "text-white",
    },
    info: {
      icon: AlertCircle,
      bgClass: "bg-blue-500",
      iconClass: "text-white",
    },
  };

  const config = configs[type] || configs.info;
  const Icon = config.icon;

  return (
    <div
      className={`fixed top-4 right-4 z-50 ${config.bgClass} text-white rounded-xl shadow-lg px-4 py-3 max-w-sm animate-slideIn`}
    >
      <div className="flex items-start gap-3">
        <Icon className={`w-5 h-5 ${config.iconClass} flex-shrink-0 mt-0.5`} />
        <div className="flex-1 min-w-0">
          {title && <h4 className="text-sm font-semibold">{title}</h4>}
          {message && (
            <p className={`text-sm opacity-90 break-words ${title ? "mt-1" : ""}`}>
              {message}
            </p>
          )}
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className="text-white/80 hover:text-white flex-shrink-0"
          >
            <XCircle className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
};
