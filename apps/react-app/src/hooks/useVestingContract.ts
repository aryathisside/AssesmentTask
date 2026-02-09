import { useState, useEffect, useCallback } from 'react';
import { Contract, formatEther, parseEther } from 'ethers';
import { BrowserProvider } from 'ethers';
import { 
  TOKEN_VESTING_ABI, 
  getContractAddress 
} from '../contracts/TokenVesting';

interface VestingData {
  beneficiary: string;
  totalAmount: string;
  released: string;
  releasableAmount: string;
  startTime: number;
  duration: number;
}

interface UseVestingContractReturn {
  vestingData: VestingData | null;
  isLoading: boolean;
  error: string | null;
  releaseTokens: () => Promise<void>;
  isReleasing: boolean;
  refreshData: () => Promise<void>;
}

/**
 * Custom hook for interacting with TokenVesting contract
 * 
 * Handles:
 * - Reading contract data (beneficiary, amounts, schedule)
 * - Releasing vested tokens
 * - Transaction states (loading, error, success)
 * - Auto-refresh on transaction success
 */
export function useVestingContract(
  provider: BrowserProvider | null,
  chainId: number | null
): UseVestingContractReturn {
  const [vestingData, setVestingData] = useState<VestingData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isReleasing, setIsReleasing] = useState(false);

  /**
   * Fetch vesting contract data
   */
  const fetchVestingData = useCallback(async () => {
    if (!provider || !chainId) {
      setVestingData(null);
      return;
    }

    const contractAddress = getContractAddress(chainId);
    if (!contractAddress) {
      setError('Contract not deployed on this network');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const contract = new Contract(contractAddress, TOKEN_VESTING_ABI, provider);

      // Fetch all data in parallel
      const [
        beneficiary,
        totalAmount,
        released,
        releasableAmount,
        startTime,
        duration,
      ] = await Promise.all([
        contract['beneficiary'](),
        contract['totalAmount'](),
        contract['released'](),
        contract['releasableAmount'](),
        contract['start'](),
        contract['duration'](),
      ]);

      setVestingData({
        beneficiary,
        totalAmount: formatEther(totalAmount),
        released: formatEther(released),
        releasableAmount: formatEther(releasableAmount),
        startTime: Number(startTime),
        duration: Number(duration),
      });
      setError(null);
    } catch (err: unknown) {
      console.error('Error fetching vesting data:', err);
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch vesting data';
      setError(errorMessage);
      setVestingData(null);
    } finally {
      setIsLoading(false);
    }
  }, [provider, chainId]);

  /**
   * Release vested tokens
   */
  const releaseTokens = useCallback(async () => {
    if (!provider || !chainId) {
      setError('Wallet not connected');
      return;
    }

    const contractAddress = getContractAddress(chainId);
    if (!contractAddress) {
      setError('Contract not deployed on this network');
      return;
    }

    // Check if there's anything to release
    if (vestingData && parseFloat(vestingData.releasableAmount) === 0) {
      setError('No tokens available to release at this time');
      return;
    }

    setIsReleasing(true);
    setError(null);

    try {
      const signer = await provider.getSigner();
      const contract = new Contract(contractAddress, TOKEN_VESTING_ABI, signer);

      // Call release function
      const tx = await contract['release']();
      
      // Wait for transaction confirmation
      const receipt = await tx.wait();

      if (receipt.status === 0) {
        throw new Error('Transaction failed');
      }

      // Refresh data after successful release
      await fetchVestingData();
    } catch (err: unknown) {
      console.error('Error releasing tokens:', err);
      
      // Handle specific error cases
      if (err instanceof Error) {
        if (err.message.includes('NoUnreleasedTokens')) {
          setError('No tokens available to release at this time');
        } else if (err.message.includes('InsufficientContractBalance')) {
          setError('Contract has insufficient balance to release tokens');
        } else if (err.message.includes('TransferFailed')) {
          setError('Transfer failed - beneficiary contract may have reverted');
        } else if (err.message.includes('user rejected')) {
          setError('Transaction rejected by user');
        } else {
          setError(err.message);
        }
      } else {
        setError('Failed to release tokens');
      }
    } finally {
      setIsReleasing(false);
    }
  }, [provider, chainId, vestingData, fetchVestingData]);

  /**
   * Auto-fetch data when provider or chainId changes
   */
  useEffect(() => {
    fetchVestingData();
  }, [fetchVestingData]);

  /**
   * Refresh data periodically (every 60 seconds)
   */
  useEffect(() => {
    if (!provider || !chainId) return;

    const interval = setInterval(() => {
      fetchVestingData();
    }, 60000); // 30 seconds

    return () => clearInterval(interval);
  }, [provider, chainId, fetchVestingData]);

  return {
    vestingData,
    isLoading,
    error,
    releaseTokens,
    isReleasing,
    refreshData: fetchVestingData,
  };
}
