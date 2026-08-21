// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

import "./ICalculator.sol";

contract Calculator is ICalculator {
    function add(uint256 a, uint256 b) external pure override returns (uint256) {
        return a + b;
    }

    function subtract(uint256 a, uint256 b) external pure override returns (uint256) {
        return a - b;
    }

    function multiply(uint256 a, uint256 b) external pure override returns (uint256) {
        return a * b;
    }

    function divide(uint256 a, uint256 b) external pure override returns (uint256) {
        require(b != 0, "Division by zero is not allowed");
        return a / b;
    }
}