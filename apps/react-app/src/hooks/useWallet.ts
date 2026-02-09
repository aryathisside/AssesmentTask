import { useState, useEffect, useCallback } from 'react';
import { BrowserProvider, Eip1193Provider } from 'ethers';
import { isSupportedNetwork, SUPPORTED_NETWORKS } from '../contracts/TokenVesting';

// Extend Eip1193Provider to include event listener methods
interface EthereumProvider extends Eip1193Provider {
  on(event: 'accountsChanged', handler: (accounts: string[]) => void): void;
  on(event: 'chainChanged', handler: (chainId: string) => void): void;
  on(event: string, handler: (...args: unknown[]) => void): void;
  removeListener(event: 'accountsChanged', handler: (accounts: string[]) => void): void;
  removeListener(event: 'chainChanged', handler: (chainId: string) => void): void;
  removeListener(event: string, handler: (...args: unknown[]) => void): void;
}

interface WalletState {
  account: string | null;
  chainId: number | null;
  isConnecting: boolean;
  error: string | null;
  provider: BrowserProvider | null;
} 

/**
 * Custom hook for managing MetaMask wallet connection
 * 
 * Handles:
 * - Wallet connection and disconnection
 * - Account changes
 * - Network changes
 * - Network validation
 * - Error states
 */
export function useWallet() {
  const [state, setState] = useState<WalletState>({
    account: null,
    chainId: null,
    isConnecting: false,
    error: null,
    provider: null,
  });

  const ethereum = typeof window !== 'undefined' 
    ? (window as unknown as { ethereum?: EthereumProvider }).ethereum 
    : null;

  /**
   * Connect to MetaMask wallet
   */
  const connect = useCallback(async () => {
    if (!ethereum) {
      setState(prev => ({
        ...prev,
        error: 'MetaMask is not installed. Please install MetaMask to use this DApp.',
      }));
      return;
    }

    setState(prev => ({ ...prev, isConnecting: true, error: null }));

    try {
      const provider = new BrowserProvider(ethereum);
      
      // Request account access
      const accounts = await provider.send('eth_requestAccounts', []);
      const network = await provider.getNetwork();
      const chainId = Number(network.chainId);

      // Validate network
      if (!isSupportedNetwork(chainId)) {
        setState(prev => ({
          ...prev,
          isConnecting: false,
          error: `Unsupported network. Please switch to Hardhat Local (31337) or Sepolia (11155111).`,
        }));
        return;
      }

      setState({
        account: accounts[0],
        chainId,
        isConnecting: false,
        error: null,
        provider,
      });
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to connect wallet';
      setState(prev => ({
        ...prev,
        isConnecting: false,
        error: errorMessage,
      }));
    }
  }, [ethereum]);

  /**
   * Disconnect wallet (clear state)
   */
  const disconnect = useCallback(() => {
    setState({
      account: null,
      chainId: null,
      isConnecting: false,
      error: null,
      provider: null,
    });
  }, []);

  /**
   * Switch to a supported network
   */
  const switchNetwork = useCallback(async (targetChainId: number) => {
    if (!ethereum) return;

    const networkConfig = SUPPORTED_NETWORKS[targetChainId as keyof typeof SUPPORTED_NETWORKS];
    if (!networkConfig) {
      setState(prev => ({ ...prev, error: 'Network configuration not found' }));
      return;
    }

    try {
      // Try to switch to the network
      await ethereum.request({
        method: 'wallet_switchEthereumChain',
        params: [{ chainId: networkConfig.chainId }],
      });
    } catch (switchError: unknown) {
      // This error code indicates that the chain has not been added to MetaMask
      if (switchError && typeof switchError === 'object' && 'code' in switchError && switchError.code === 4902) {
        try {
          await ethereum.request({
            method: 'wallet_addEthereumChain',
            params: [networkConfig],
          });
        } catch (addError: unknown) {
          const errorMessage = addError instanceof Error ? addError.message : 'Failed to add network';
          setState(prev => ({ ...prev, error: errorMessage }));
        }
      } else {
        const errorMessage = switchError instanceof Error ? switchError.message : 'Failed to switch network';
        setState(prev => ({ ...prev, error: errorMessage }));
      }
    }
  }, [ethereum]);

  /**
   * Handle account changes
   */
  useEffect(() => {
    if (!ethereum) return;

    const handleAccountsChanged = (accounts: string[]) => {
      if (accounts.length === 0) {
        // User disconnected wallet
        disconnect();
      } else {
        setState(prev => ({ ...prev, account: accounts[0] }));
      }
    };

    const handleChainChanged = (chainIdHex: string) => {
      const chainId = parseInt(chainIdHex, 16);
      
      if (!isSupportedNetwork(chainId)) {
        setState(prev => ({
          ...prev,
          chainId,
          error: `Unsupported network (Chain ID: ${chainId}). Please switch to a supported network.`,
        }));
      } else {
        setState(prev => ({ ...prev, chainId, error: null }));
        // Reload to reset state properly
        window.location.reload();
      }
    };

    ethereum.on('accountsChanged', handleAccountsChanged);
    ethereum.on('chainChanged', handleChainChanged);

    return () => {
      ethereum.removeListener('accountsChanged', handleAccountsChanged);
      ethereum.removeListener('chainChanged', handleChainChanged);
    };
  }, [ethereum, disconnect]);

  /**
   * Auto-connect if previously connected
   */
  useEffect(() => {
    const checkConnection = async () => {
      if (!ethereum) return;

      try {
        const provider = new BrowserProvider(ethereum);
        const accounts = await provider.send('eth_accounts', []);
        
        if (accounts.length > 0) {
          const network = await provider.getNetwork();
          const chainId = Number(network.chainId);

          if (isSupportedNetwork(chainId)) {
            setState({
              account: accounts[0],
              chainId,
              isConnecting: false,
              error: null,
              provider,
            });
          }
        }
      } catch (error) {
        // Silently fail - user not connected
      }
    };

    checkConnection();
  }, [ethereum]);

  return {
    ...state,
    connect,
    disconnect,
    switchNetwork,
    isConnected: !!state.account,
    isWrongNetwork: state.chainId !== null && !isSupportedNetwork(state.chainId),
  };
}
