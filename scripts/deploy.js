import { network } from "hardhat";

async function main() {
  const { ethers } = await network.create();

  const Calculator = await ethers.getContractFactory("Calculator");
  const calculator1 = await Calculator.deploy();
  await calculator1.waitForDeployment();
  const calc1Address = await calculator1.getAddress();
  console.log(`Calculator 1 deployed to: ${calc1Address}`);

  const calculator2 = await Calculator.deploy();
  await calculator2.waitForDeployment();
  const calc2Address = await calculator2.getAddress();
  console.log(`Calculator 2 deployed to: ${calc2Address}`);

  const CalculatorUser = await ethers.getContractFactory("CalculatorUser");
  const calculatorUser = await CalculatorUser.deploy();
  await calculatorUser.waitForDeployment();
  const userAddress = await calculatorUser.getAddress();
  console.log(`CalculatorUser deployed to: ${userAddress}`);

  console.log("\n--- Testing Calculator 1 ---");
  const addRes = await calculatorUser.calculateAdd(calc1Address, 10, 20);
  console.log(`10 + 20 = ${addRes}`);

  const subRes = await calculatorUser.calculateSubtract(calc1Address, 20, 10);
  console.log(`20 - 10 = ${subRes}`);

  const mulRes = await calculatorUser.calculateMultiply(calc1Address, 10, 20);
  console.log(`10 * 20 = ${mulRes}`);

  console.log("\n--- Testing Calculator 2 with same User contract ---");
  const divRes2 = await calculatorUser.calculateDivide(calc2Address, 100, 5);
  console.log(`Calculator 2 -> 100 / 5 = ${divRes2}`);

  console.log("\n--- Testing Division by Zero (should fail) ---");
  try {
    await calculatorUser.calculateDivide(calc1Address, 10, 0);
  } catch (error) {
    console.log("Successfully caught expected error:", error.reason || error.message);
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});