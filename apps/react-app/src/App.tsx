import React from 'react';
import logo from './assets/logo.png';
import { useWallet } from './hooks/useWallet';
import { useVestingContract } from './hooks/useVestingContract';
import { WalletConnect } from './components/WalletConnect';
import { ErrorDisplay } from './components/ErrorDisplay';
import { NetworkWarning } from './components/NetworkWarning';
import { VestingInfo } from './components/VestingInfo';

/**
 * Main App Component
 * 
 * Orchestrates wallet connection, network validation, and vesting contract interaction
 * 
 * Architecture:
 * - Hooks handle all business logic (wallet, contract)
 * - Components handle presentation
 * - Clear separation of concerns
 */
const App: React.FC = () => {
  const {
    account,
    chainId,
    provider,
    isConnecting,
    error: walletError,
    connect,
    disconnect,
    switchNetwork,
    isConnected,
    isWrongNetwork,
  } = useWallet();

  const {
    vestingData,
    isLoading: isLoadingVesting,
    error: vestingError,
    releaseTokens,
    isReleasing,
  } = useVestingContract(provider, chainId);

  const handleDismissError = () => {
    // Errors will be reset on next action
  };

  return (
    <section className="container py-6 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8 p-6 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl shadow-xl">
        <div className="p-3 bg-white/20 backdrop-blur-sm rounded-xl">
          <img src={logo} alt="Logo" className="size-12" />
        </div>
        <div>
          <h1 className="text-3xl font-bold mb-0 text-white">TokenVesting DApp</h1>
          <p className="text-blue-100 text-sm">Secure ETH vesting management</p>
        </div>
      </div>

      {/* Wallet Connection */}
      <div className="mb-6">
        <WalletConnect
          account={account}
          isConnecting={isConnecting}
          onConnect={connect}
          onDisconnect={disconnect}
        />
      </div>

      {/* Wallet Error */}
      {walletError && (
        <div className="mb-6">
          <ErrorDisplay message={walletError} onDismiss={handleDismissError} />
        </div>
      )}

      {/* Wrong Network Warning */}
      {isConnected && isWrongNetwork && chainId && (
        <div className="mb-6">
          <NetworkWarning
            currentChainId={chainId}
            onSwitchNetwork={switchNetwork}
          />
        </div>
      )}

      {/* Not Connected State */}
      {!isConnected && (
        <div className="p-12 bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-2xl text-center shadow-lg">
          <div className="inline-block p-6 bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/30 dark:to-purple-900/30 rounded-full mb-6">
            <span className="icon-[carbon--wallet] text-7xl text-blue-600 dark:text-blue-400" />
          </div>
          <h2 className="text-2xl font-bold mb-3 bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
            Connect Your Wallet
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-md mx-auto">
            Please connect your MetaMask wallet to view vesting information and release tokens.
          </p>
          <div className="inline-block p-6 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 text-left">
            <p className="text-sm font-semibold mb-3 flex items-center gap-2">
              <span className="icon-[carbon--checkmark-filled] text-green-500" />
              Requirements:
            </p>
            <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-2">
              <li className="flex items-start gap-2">
                <span className="icon-[carbon--dot-mark] text-blue-500 mt-1" />
                MetaMask browser extension installed
              </li>
              <li className="flex items-start gap-2">
                <span className="icon-[carbon--dot-mark] text-blue-500 mt-1" />
                Connected to Hardhat Local (31337) or Sepolia (11155111)
              </li>
              <li className="flex items-start gap-2">
                <span className="icon-[carbon--dot-mark] text-blue-500 mt-1" />
                Contract deployed at the configured address
              </li>
            </ul>
          </div>
        </div>
      )}

      {/* Connected & Valid Network */}
      {isConnected && !isWrongNetwork && (
        <>
          {/* Vesting Contract Error */}
          {vestingError && (
            <div className="mb-6">
              <ErrorDisplay message={vestingError} onDismiss={handleDismissError} />
            </div>
          )}

          {/* Vesting Information */}
          {vestingData && (
            <VestingInfo
              data={vestingData}
              isLoading={isLoadingVesting}
              onRelease={releaseTokens}
              isReleasing={isReleasing}
            />
          )}

          {/* Loading State */}
          {!vestingData && !vestingError && isLoadingVesting && (
            <div className="p-6 border border-gray-300 dark:border-gray-700 rounded-lg">
              <div className="flex items-center justify-center gap-3 py-8">
                <span className="icon-[carbon--hourglass] text-2xl animate-spin" />
                <span className="text-gray-600 dark:text-gray-400">Loading vesting data...</span>
              </div>
            </div>
          )}
        </>
      )}

      {/* Footer Info */}
      <div className="mt-8 p-6 bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 rounded-2xl border border-gray-200 dark:border-gray-700">
        <div className="flex items-center gap-2 mb-4">
          <span className="icon-[carbon--information] text-blue-600 dark:text-blue-400 text-xl" />
          <h3 className="text-sm font-bold text-gray-800 dark:text-gray-200">How it works</h3>
        </div>
        <ul className="text-xs text-gray-600 dark:text-gray-400 space-y-2 grid grid-cols-1 md:grid-cols-2 gap-x-6">
          <li className="flex items-start gap-2">
            <span className="icon-[carbon--number-1] text-blue-500 mt-0.5 flex-shrink-0" />
            <span>Connect your MetaMask wallet to the DApp</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="icon-[carbon--number-2] text-blue-500 mt-0.5 flex-shrink-0" />
            <span>Ensure you're on a supported network (Hardhat Local or Sepolia)</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="icon-[carbon--number-3] text-blue-500 mt-0.5 flex-shrink-0" />
            <span>View your vesting schedule and available amounts</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="icon-[carbon--number-4] text-blue-500 mt-0.5 flex-shrink-0" />
            <span>Release vested ETH when available (funds go to the beneficiary)</span>
          </li>
        </ul>
      </div>
    </section>
  );
};

export default App;
