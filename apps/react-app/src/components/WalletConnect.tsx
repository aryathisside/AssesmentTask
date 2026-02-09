import React from 'react';

interface WalletConnectProps {
  account: string | null;
  isConnecting: boolean;
  onConnect: () => void;
  onDisconnect: () => void;
}

/**
 * WalletConnect Component
 * 
 * Displays wallet connection button and connected account info
 */
export const WalletConnect: React.FC<WalletConnectProps> = ({
  account,
  isConnecting,
  onConnect,
  onDisconnect,
}) => {
  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  if (account) {
    return (
      <div className="flex items-center gap-4">
        <div className="px-4 py-2 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg">
          <div className="flex items-center gap-2">
            <span className="icon-[carbon--checkmark-filled] text-green-600 dark:text-green-400" />
            <span className="text-sm font-medium text-green-700 dark:text-green-300">
              {formatAddress(account)}
            </span>
          </div>
        </div>
        <button
          onClick={onDisconnect}
          className="btn btn-secondary text-sm"
        >
          Disconnect
        </button>
      </div>
    );
  }

  return (
    <button
      onClick={onConnect}
      disabled={isConnecting}
      className="btn btn-primary"
    >
      <span className="icon-[carbon--wallet] text-2xl mr-2" />
      {isConnecting ? 'Connecting...' : 'Connect Wallet'}
    </button>
  );
};
