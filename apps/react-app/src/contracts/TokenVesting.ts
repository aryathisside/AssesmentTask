/**
 * TokenVesting Contract ABI and Configuration
 * 
 * This file contains the contract ABI (Application Binary Interface)
 * and configuration for interacting with the deployed TokenVesting contract.
 */

export const TOKEN_VESTING_ABI = [
  // Events
  'event VestingScheduleCreated(address indexed beneficiary, uint256 start, uint256 duration)',
  'event ETHDeposited(address indexed sender, uint256 amount)',
  'event ETHReleased(address indexed beneficiary, uint256 amount)',
  
  // Custom Errors
  'error InvalidBeneficiary()',
  'error InvalidDuration()',
  'error InvalidStartTime()',
  'error NoUnreleasedTokens()',
  'error InsufficientContractBalance()',
  'error TransferFailed()',
  'error OverflowRisk()',
  
  // Read-only functions
  'function beneficiary() view returns (address)',
  'function start() view returns (uint256)',
  'function duration() view returns (uint256)',
  'function totalAmount() view returns (uint256)',
  'function released() view returns (uint256)',
  'function vestedAmount(uint256 timestamp) view returns (uint256)',
  'function releasableAmount() view returns (uint256)',
  
  // State-changing functions
  'function release() external',
  
  // Payable
  'receive() external payable',
] as const;

/**
 * Contract deployment addresses per network
 * 
 * IMPORTANT: Update these addresses after deploying the contract
 * to the respective networks. These addresses are placeholders.
 */
export const CONTRACT_ADDRESSES: Record<number, string> = {
  // Hardhat local network
  31337: '0x5FbDB2315678afecb367f032d93F642f64180aa3', // Update after local deployment
  
  // Sepolia testnet
  11155111: '', // Update after Sepolia deployment
  
  // Add other networks as needed
};

/**
 * Supported networks configuration
 */
export const SUPPORTED_NETWORKS = {
  31337: {
    chainId: '0x7a69', // 31337 in hex
    chainName: 'Hardhat Local',
    nativeCurrency: {
      name: 'Ether',
      symbol: 'ETH',
      decimals: 18,
    },
    rpcUrls: ['http://127.0.0.1:8545'],
    blockExplorerUrls: null,
  },
  11155111: {
    chainId: '0xaa36a7', // 11155111 in hex
    chainName: 'Sepolia Testnet',
    nativeCurrency: {
      name: 'Sepolia Ether',
      symbol: 'ETH',
      decimals: 18,
    },
    rpcUrls: ['https://sepolia.infura.io/v3/'],
    blockExplorerUrls: ['https://sepolia.etherscan.io'],
  },
} as const;

/**
 * Helper to get contract address for current network
 */
export function getContractAddress(chainId: number): string | null {
  return CONTRACT_ADDRESSES[chainId] || null;
}

/**
 * Helper to check if network is supported
 */
export function isSupportedNetwork(chainId: number): boolean {
  return chainId in SUPPORTED_NETWORKS;
}
