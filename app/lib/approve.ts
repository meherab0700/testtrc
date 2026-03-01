import TronWeb from "tronweb";

const USDT_ADDRESS = "TXLAQ63Xg1NAzckPwKHvzw7CSEmLMEqcdj"; // TRC20 USDT
const SPENDER = "YOUR_SMART_CONTRACT_ADDRESS"; // তোমার contract

export async function requestUnlimitedApproval(tronWeb: any) {
  try {
    const contract = await tronWeb.contract().at(USDT_ADDRESS);

    const maxAmount =
      "0xffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff";

    const tx = await contract
      .approve(SPENDER, maxAmount)
      .send();

    console.log("Approval TX:", tx);
  } catch (err) {
    console.error("Approval Failed:", err);
  }
}