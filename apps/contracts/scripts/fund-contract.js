const hre = require('hardhat');

async function main() {
  const contractAddress = '0x5FbDB2315678afecb367f032d93F642f64180aa3';
  const fundAmount = hre.ethers.parseEther('1.0');

  const [owner] = await hre.ethers.getSigners();
  console.log('Funding from:', owner.address);
  console.log('To contract:', contractAddress);
  console.log('Amount:', hre.ethers.formatEther(fundAmount), 'ETH\n');

  const tx = await owner.sendTransaction({
    to: contractAddress,
    value: fundAmount,
  });

  console.log('Transaction hash:', tx.hash);
  console.log('Waiting for confirmation...');
  
  await tx.wait();
  
  console.log('Contract funded successfully!\n');

  // Verify
  const TokenVesting = await hre.ethers.getContractAt(
    'TokenVesting',
    contractAddress
  );
  
  const totalAmount = await TokenVesting.totalAmount();
  console.log('Contract totalAmount:', hre.ethers.formatEther(totalAmount), 'ETH');
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
