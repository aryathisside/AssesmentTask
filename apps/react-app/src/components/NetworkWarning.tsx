import React from 'react';

interface NetworkWarningProps {
  currentChainId: number;
  onSwitchNetwork: (chainId: number) => void;
}

/**
 * NetworkWarning Component
 * 
 * Displays warning when connected to unsupported network
 * and provides buttons to switch to supported networks
 */
export const NetworkWarning: React.FC<NetworkWarningProps> = ({
  currentChainId,
  onSwitchNetwork,
}) => {
  return (
    <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
      <div className="flex items-start gap-3">
        <span className="icon-[carbon--warning-alt-filled] text-yellow-600 dark:text-yellow-400 text-xl flex-shrink-0 mt-0.5" />
        <div className="flex-1">
          <h3 className="font-semibold text-yellow-800 dark:text-yellow-200 mb-1">
            Unsupported Network
          </h3>
          <p className="text-sm text-yellow-700 dark:text-yellow-300 mb-3">
            You're connected to network (Chain ID: {currentChainId}). 
            Please switch to a supported network.
          </p>
          <div className="flex gap-2">
            <button
              onClick={() => onSwitchNetwork(31337)}
              className="px-3 py-1.5 text-sm bg-yellow-600 hover:bg-yellow-700 text-white rounded transition-colors"
            >
              Switch to Hardhat Local
            </button>
            <button
              onClick={() => onSwitchNetwork(11155111)}
              className="px-3 py-1.5 text-sm bg-yellow-600 hover:bg-yellow-700 text-white rounded transition-colors"
            >
              Switch to Sepolia
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
