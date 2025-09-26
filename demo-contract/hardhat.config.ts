import { HardhatUserConfig } from "hardhat/config";
import "@nomicfoundation/hardhat-toolbox-viem";
import dotenv from "dotenv";

dotenv.config();
console.log(`ZAN_API_KEY: ${process.env.ZAN_API_KEY}`);
console.log(`ETHERSCAN_API_KEY: ${process.env.ETHERSCAN_API_KEY}`);

const config: HardhatUserConfig = {
  solidity: {
    version: "0.8.24",
    settings: {
      optimizer: {
        enabled: true,
        runs: 200,
      },
    },
  },
  networks: {
    localhost: {
      url: "http://127.0.0.1:8545",
    },
    // 由于本地next网站并未部署, 所以暂时无法使用(请使用本地测试)
    sepolia: {
      url: `https://api.zan.top/node/v1/eth/sepolia/${process.env.ZAN_API_KEY}`, // 实际项目中需要替换为你的 ZAN 的 RPC 地址，这里用的是测试用的公共地址，可能不稳定
      accounts: ["59c6995e998f97a5a0044966f0945389dc9e86dae88c7a8412f4603b6b78690d"], // 替换为你的钱包私钥
    },
  },
  etherscan: {
    apiKey: {
      sepolia: `${process.env.ETHERSCAN_API_KEY}`, // 替换为你的 Etherscan API Key
    },
  },
};

export default config;
