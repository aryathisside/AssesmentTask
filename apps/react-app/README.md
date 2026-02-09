# TokenVesting DApp - React Implementation

A production-ready decentralized application for interacting with the TokenVesting smart contract.

## Features

- Connect/disconnect MetaMask wallet
- Auto-detect connected wallet on page load
- Network validation (Hardhat Local / Sepolia)
- Switch network functionality
- Display vesting schedule information
- Show beneficiary address
- Display total vested, released, and claimable amounts
- Release vested ETH with transaction handling
- Comprehensive error handling:
  - User rejection
  - Transaction reversion
  - Insufficient balance
  - Wrong network
  - Missing MetaMask
- Loading states for all async operations
- Real-time data refresh (every 10 seconds)
- Responsive design with dark mode support

## Architecture

### Clear Separation of Concerns

```
src/
├── contracts/        # Contract ABI and configuration
├── hooks/           # Business logic (wallet, contract interaction)
├── components/      # Presentational components
└── App.tsx         # Main orchestrator
```

### Hooks

- **useWallet.ts**: Manages MetaMask connection, account/network changes, network switching
- **useVestingContract.ts**: Handles contract reads, writes, and transaction states

### Components

- **WalletConnect**: Wallet connection UI
- **NetworkWarning**: Unsupported network alert with switch buttons
- **ErrorDisplay**: Error message display
- **VestingInfo**: Vesting data visualization and release button

## Setup Instructions

### 1. Install Dependencies

```bash
# From the root of the monorepo
npm install

# Or just for the React app
cd apps/react-app
npm install --ignore-scripts
```

### 2. Configure Contract Address

Edit `src/contracts/TokenVesting.ts` and update the contract address for your network:

```typescript
export const CONTRACT_ADDRESSES: Record<number, string> = {
  31337: '0xYourContractAddressHere',  // Hardhat Local
  11155111: '0xYourContractAddressHere', // Sepolia
};
```

### 3. Deploy Contract (if testing locally)

```bash
# Terminal 1: Start Hardhat node
cd apps/contracts
npx hardhat node

# Terminal 2: Deploy contract
npx hardhat run scripts/deploy.js --network localhost

# Copy the deployed address and update CONTRACT_ADDRESSES above
```

### 4. Fund the Contract

Send ETH to the contract address:

```bash
# Using cast (Foundry)
cast send <CONTRACT_ADDRESS> --value 1ether --private-key <PRIVATE_KEY>

# Or from MetaMask
# Just send ETH to the contract address
```

### 5. Run the DApp

```bash
cd apps/react-app
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## Usage

1. **Connect Wallet**: Click "Connect Wallet" and approve MetaMask connection
2. **Check Network**: Ensure you're on Hardhat Local (31337) or Sepolia (11155111)
3. **View Vesting Info**: See beneficiary, amounts, schedule, and progress
4. **Release Tokens**: Click "Release Vested ETH" when tokens are available

## Error Handling

The DApp handles all specified error cases:

- **User Rejection**: Clear message when user rejects transaction
- **Transaction Revert**: Displays specific revert reason (NoUnreleasedTokens, InsufficientContractBalance, etc.)
- **Wrong Network**: Shows warning with quick-switch buttons
- **No MetaMask**: Prompts user to install MetaMask
- **Loading States**: Shows spinners during async operations
- **Zero Claimable**: Disables release button with explanation

## Technical Implementation

### Safe Async Handling

All Web3 calls are wrapped in try-catch blocks with specific error handling:

```typescript
try {
  const tx = await contract.release();
  await tx.wait();
  // Refresh data
} catch (err) {
  if (err.message.includes('NoUnreleasedTokens')) {
    // Specific handling
  }
}
```

### No Hard-coded Assumptions

- Contract addresses are configurable per network
- Network IDs are defined in constants
- All blockchain data is fetched dynamically
- No magic numbers or hard-coded values

### Clean Separation

- **Hooks**: All blockchain logic, no UI
- **Components**: All UI, no blockchain logic
- **Config**: All constants and addresses

## Testing Locally

1. Start Hardhat node with the vesting contract deployed
2. Add Hardhat network to MetaMask:
   - Network Name: Hardhat Local
   - RPC URL: http://127.0.0.1:8545
   - Chain ID: 31337
   - Currency: ETH
3. Import one of the Hardhat test accounts into MetaMask
4. Fund the vesting contract with ETH
5. Test wallet connection, network switching, and releasing tokens

## Production Deployment

Before deploying to production:

1. Deploy contract to mainnet/desired network
2. Update `CONTRACT_ADDRESSES` in `TokenVesting.ts`
3. Build the app: `npm run build`
4. Deploy `dist/` folder to hosting (Vercel, Netlify, IPFS, etc.)
5. Ensure HTTPS for MetaMask compatibility

## Dependencies

- **react** ^18.2.0
- **ethers** ^6.8.0 - Ethereum interaction
- **vite** ^5.0.8 - Build tool
- **typescript** ^5.2.2
- **tailwindcss** ^3.4.10 - Styling

## Browser Support

- Modern browsers with MetaMask extension
- Chrome, Firefox, Brave, Edge

## License

MIT
