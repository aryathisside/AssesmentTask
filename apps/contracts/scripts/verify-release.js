const hre = require('hardhat');

async function main() {
  const contractAddress = '0x5FbDB2315678afecb367f032d93F642f64180aa3';
  
  const TokenVesting = await hre.ethers.getContractAt(
    'TokenVesting',
    contractAddress
  );

  console.log('=== Contract State ===\n');
  
  const beneficiary = await TokenVesting.beneficiary();
  const totalAmount = await TokenVesting.totalAmount();
  const released = await TokenVesting.released();
  const releasable = await TokenVesting.releasableAmount();
  
  console.log('Beneficiary:', beneficiary);
  console.log('Total Vested:', hre.ethers.formatEther(totalAmount), 'ETH');
  console.log('Already Released:', hre.ethers.formatEther(released), 'ETH');
  console.log('Available to Release:', hre.ethers.formatEther(releasable), 'ETH');
  console.log('\n=== Verification ===');
  console.log('Released amount:', hre.ethers.formatEther(released), 'ETH');
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
