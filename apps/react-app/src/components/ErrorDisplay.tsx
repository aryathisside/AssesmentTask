import React from 'react';

interface ErrorDisplayProps {
  message: string;
  onDismiss?: () => void;
}

/**
 * ErrorDisplay Component
 * 
 * Displays error messages with optional dismiss button
 */
export const ErrorDisplay: React.FC<ErrorDisplayProps> = ({ message, onDismiss }) => {
  return (
    <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
      <div className="flex items-start gap-3">
        <span className="icon-[carbon--warning-filled] text-red-600 dark:text-red-400 text-xl flex-shrink-0 mt-0.5" />
        <div className="flex-1">
          <p className="text-sm text-red-800 dark:text-red-200">{message}</p>
        </div>
        {onDismiss && (
          <button
            onClick={onDismiss}
            className="text-red-600 dark:text-red-400 hover:text-red-800 dark:hover:text-red-200"
            aria-label="Dismiss error"
          >
            <span className="icon-[carbon--close] text-xl" />
          </button>
        )}
      </div>
    </div>
  );
};
