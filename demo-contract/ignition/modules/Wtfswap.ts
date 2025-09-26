import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

const WtfswapModule = buildModule("Wtfswap", (m) => {
  const from = '0x5768a5Ef0286A154b7da341b7C928f2f2232Fff4';
  const poolManager = m.contract("PoolManager",[],{ from });
  const swapRouter = m.contract("SwapRouter", [poolManager],{ from });
  const positionManager = m.contract("PositionManager", [poolManager],{ from });

  return {
    poolManager,
    swapRouter,
    positionManager,
  };
});

export default WtfswapModule;
