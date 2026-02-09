# Part 3: Written Technical Questions

## Question 1: Why is `call` preferred over `transfer`?

**Answer:**

`call` is preferred over `transfer` because `transfer` forwards only 2,300 gas, which became unreliable after the Istanbul hard fork changed gas costs for certain operations. If the recipient is a smart contract that requires more than 2,300 gas in its `receive()` or `fallback()` function, the transfer will fail even when it shouldn't, potentially locking funds permanently. `call` forwards all available gas, making it compatible with any recipient contract and following the modern best practice for ETH transfers.

---

## Question 2: How would you secure this contract behind a proxy?

**Answer:**

I would use the UUPS (Universal Upgradeable Proxy Standard) or Transparent Proxy pattern. The implementation would include: (1) separating storage variables into a separate storage contract/pattern to prevent storage collisions, (2) adding an `initialize()` function instead of a constructor for proxy compatibility, (3) implementing access control (e.g., Ownable) to restrict who can upgrade the implementation, and (4) using OpenZeppelin's upgradeable contract libraries. The proxy would delegate all calls to the implementation while maintaining its own storage, allowing logic updates without changing the contract address or losing state.

---

## Question 3: Why are frontend-only validations dangerous?

**Answer:**

Frontend-only validations are dangerous because they can be trivially bypassed by users interacting directly with the smart contract through tools like Etherscan, Foundry's cast, or custom scripts. Malicious actors can craft transactions that skip the frontend entirely, potentially exploiting vulnerabilities that the frontend was meant to prevent. All critical validations must be enforced at the smart contract level where they cannot be circumvented. The frontend should mirror contract validations for UX purposes only, not security.

---

## Question 4: How can users be protected from malicious UIs?

**Answer:**

Users can be protected by: (1) verifying contract addresses on blockchain explorers and checking verified source code before interacting, (2) using hardware wallets that show transaction details for manual review, (3) carefully reading MetaMask transaction prompts including the recipient address and value being sent, and (4) using established DApp URLs through official channels (not phishing links). Additionally, contract developers should emit comprehensive events, use standardized interfaces, and publish detailed documentation so users can verify expected behavior independently of any single UI.

---

## Question 5: What would you audit first in a vesting contract?

**Answer:**

I would audit the arithmetic and timing logic first, specifically: (1) checking for overflow/underflow in vesting calculations (though Solidity 0.8+ has built-in checks), (2) verifying that the beneficiary cannot be zero address or changed maliciously, (3) ensuring `released` amount tracking is accurate and cannot be manipulated, (4) confirming the contract balance is always sufficient for pending releases, and (5) validating that the vesting schedule cannot be bypassed through reentrancy or other attack vectors. The core invariant that "total released ≤ total vested ≤ total deposited" must hold at all times.

