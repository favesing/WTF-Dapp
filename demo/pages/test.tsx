import { 
  useReadPoolManagerGetAllPools, 
  useSimulateSwapRouterExactInput 
} from "@/utils/contracts";

import { hardhat } from "wagmi/chains";
import { WagmiWeb3ConfigProvider, Hardhat } from "@ant-design/web3-wagmi";
import { Button } from "antd";
import { createConfig, http } from "wagmi";
import { Connector, ConnectButton } from "@ant-design/web3";
import SafeHydrate from "@/components/SafeHydrate";

const config = createConfig({
  chains: [hardhat],
  transports: {
    [hardhat.id]: http("http://127.0.0.1:8545/"),
  },
});

const CallTest = () => {
  const { data, refetch } = useReadPoolManagerGetAllPools({
    address: "0x5FbDB2315678afecb367f032d93F642f64180aa3",
  });
  console.log("get data", data);

  // const { data, refetch } = useSimulateSwapRouterExactInput({
  //   address: "0x9fE46736679d2D9a65F0992F2272dE9f3c7fa6e0",
  //   args: [
  //     {
  //       tokenIn: '0x9fE46736679d2D9a65F0992F2272dE9f3c7fa6e0',
  //       tokenOut: '0x9fE46736679d2D9a65F0992F2272dE9f3c7fa6e0',
  //       indexPath: [],
  //       recipient: '0x0000000000000000000000000000000000000000',
  //       deadline: BigInt(Math.floor(Date.now() / 1000) + 60 * 20), // 20 minutes from now
  //       amountIn: BigInt(123),
  //       amountOutMinimum: BigInt(0),
  //       sqrtPriceLimitX96: BigInt(123),
  //     },
  //   ],
  // });
  // console.log("get data", data);

  return (
    <>
      {data?.toString()}
      <Button
        onClick={() => {
          refetch();
        }}
      >
        refetch
      </Button>
    </>
  );
};

export default function Web3() {
  return (
    <SafeHydrate>
      <WagmiWeb3ConfigProvider
        config={config}
        eip6963={{autoAddInjectedWallets: true,}}
        chains={[Hardhat]}
      >
        <Connector>
          <ConnectButton />
        </Connector>
        <CallTest />
      </WagmiWeb3ConfigProvider>
    </SafeHydrate>
  );
}
