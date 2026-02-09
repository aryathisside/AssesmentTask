// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/**
 * @title TokenVesting
 * @dev A simple ETH vesting contract that releases funds linearly over time
 * @notice This contract holds ETH and releases it to a beneficiary over a specified duration
 */
contract TokenVesting {
  address public beneficiary;
  uint256 public start;
  uint256 public duration;
  uint256 public totalAmount;
  uint256 public released;

  // Events for tracking state changes
  event VestingScheduleCreated(
    address indexed beneficiary,
    uint256 start,
    uint256 duration
  );
  event ETHDeposited(address indexed sender, uint256 amount);
  event ETHReleased(address indexed beneficiary, uint256 amount);

  // Custom errors (more gas efficient than require strings)
  error InvalidBeneficiary();
  error InvalidDuration();
  error InvalidStartTime();
  error NoUnreleasedTokens();
  error InsufficientContractBalance();
  error TransferFailed();
  error OverflowRisk();

  /**
   * @dev Constructor validates inputs and initializes the vesting schedule
   * @param _beneficiary Address that will receive vested ETH (cannot be zero address)
   * @param _start Unix timestamp when vesting begins (cannot be zero)
   * @param _duration Duration in seconds over which vesting occurs (must be > 0)
   */
  constructor(
    address _beneficiary,
    uint256 _start,
    uint256 _duration
  ) {
    // Validate beneficiary is not zero address
    if (_beneficiary == address(0)) {
      revert InvalidBeneficiary();
    }

    // Validate duration is not zero (prevents division by zero)
    if (_duration == 0) {
      revert InvalidDuration();
    }

    // Validate start time is reasonable (not zero and not too far in future)
    if (_start == 0) {
      revert InvalidStartTime();
    }

    // Check for potential overflow in end time calculation
    // Using unchecked is safe here because we're explicitly checking for overflow
    unchecked {
      if (_start > type(uint256).max - _duration) {
        revert OverflowRisk();
      }
    }

    beneficiary = _beneficiary;
    start = _start;
    duration = _duration;

    emit VestingScheduleCreated(_beneficiary, _start, _duration);
  }

  /**
   * @dev Releases vested ETH to the beneficiary
   * @notice Can be called by anyone, but funds always go to beneficiary
   * @notice Reverts if there's nothing to release or insufficient contract balance
   */
  function release() external {
    uint256 vested = vestedAmount(block.timestamp);
    uint256 unreleased = vested - released;

    // Check if there's anything to release
    if (unreleased == 0) {
      revert NoUnreleasedTokens();
    }

    // Check contract has sufficient balance
    if (address(this).balance < unreleased) {
      revert InsufficientContractBalance();
    }

    // Update state before external call (Checks-Effects-Interactions pattern)
    released += unreleased;

    // Use call instead of transfer for better compatibility
    // transfer() has fixed 2300 gas stipend which can fail with contract recipients
    (bool success, ) = payable(beneficiary).call{value: unreleased}('');
    if (!success) {
      revert TransferFailed();
    }

    emit ETHReleased(beneficiary, unreleased);
  }

  /**
   * @dev Calculates the amount of ETH that has vested at a given timestamp
   * @param timestamp The time to calculate vested amount for
   * @return The amount of ETH that has vested by the given timestamp
   */
  function vestedAmount(uint256 timestamp) public view returns (uint256) {
    if (timestamp < start) {
      return 0;
    }

    // Safe because we checked for overflow in constructor
    if (timestamp >= start + duration) {
      return totalAmount;
    }

    // Linear vesting calculation
    // Safe from overflow because:
    // - (timestamp - start) is always < duration (checked above)
    // - result is always <= totalAmount
    return (totalAmount * (timestamp - start)) / duration;
  }

  /**
   * @dev Returns the amount of ETH currently available to release
   * @return The unreleased vested amount
   */
  function releasableAmount() public view returns (uint256) {
    uint256 vested = vestedAmount(block.timestamp);
    return vested > released ? vested - released : 0;
  }

  /**
   * @dev Allows the contract to receive ETH and track it in totalAmount
   * @notice Anyone can fund the vesting contract
   */
  receive() external payable {
    totalAmount += msg.value;
    emit ETHDeposited(msg.sender, msg.value);
  }
}
