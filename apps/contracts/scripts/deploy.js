const hre = require('hardhat');

async function main() {
  // Get deployer account
  const [deployer] = await hre.ethers.getSigners();
  console.log('Deploying with account:', deployer.address);

  // Deploy TokenVesting contract
  const TokenVesting = await hre.ethers.getContractFactory('TokenVesting');
  
  // Parameters for vesting:
  // beneficiary: deployer address (in production, use actual beneficiary)
  // start: current timestamp
  // duration: 1 hour (3600 seconds) for testing
  const beneficiary = deployer.address; // Change to actual beneficiary address
  const startTime = Math.floor(Date.now() / 1000);
  const durationSeconds = 3600; // 1 hour

  console.log('Deployment parameters:');
  console.log('- Beneficiary:', beneficiary);
  console.log('- Start time:', new Date(startTime * 1000).toISOString());
  console.log('- Duration:', durationSeconds, 'seconds');

  const vestingContract = await TokenVesting.deploy(
    beneficiary,
    startTime,
    durationSeconds
  );

  await vestingContract.waitForDeployment();
  
  const contractAddress = await vestingContract.getAddress();
  console.log('\nTokenVesting deployed to:', contractAddress);
  console.log('\nTo verify on Etherscan:');
  console.log(`  npx hardhat verify --network <network> ${contractAddress} ${beneficiary} ${startTime} ${durationSeconds}`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
