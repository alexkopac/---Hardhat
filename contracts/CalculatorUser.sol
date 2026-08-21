// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

import "./ICalculator.sol";

contract CalculatorUser {
    function calculateAdd(address calculator, uint256 a, uint256 b) external pure returns (uint256) {
        return ICalculator(calculator).add(a, b);
    }

    function calculateSubtract(address calculator, uint256 a, uint256 b) external pure returns (uint256) {
        return ICalculator(calculator).subtract(a, b);
    }

    function calculateMultiply(address calculator, uint256 a, uint256 b) external pure returns (uint256) {
        return ICalculator(calculator).multiply(a, b);
    }

    function calculateDivide(address calculator, uint256 a, uint256 b) external pure returns (uint256) {
        return ICalculator(calculator).divide(a, b);
    }
}