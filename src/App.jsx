import { ConnectionProvider, WalletProvider } from "@solana/wallet-adapter-react";
import { WalletModalProvider, WalletMultiButton, WalletDisconnectButton } from "@solana/wallet-adapter-react-ui";
import { Airdrop } from "./components/Airdrop";
import { ShowSolBalance } from "./components/ShowSolBal";
import { Sendtoken } from "./components/SendToken";


function App() {


  return (
    <ConnectionProvider endpoint={"https://devnet.helius-rpc.com/?api-key=940284df-3260-4e8b-b107-fa651485d9d3"}>
      <WalletProvider wallets={[]} autoConnect>
        <WalletModalProvider>
          <WalletMultiButton></WalletMultiButton>
          <WalletDisconnectButton></WalletDisconnectButton>
          <div>
            hi there Wellcome to my airdrop
          </div>
          <div>
            <Airdrop></Airdrop>
          <ShowSolBalance></ShowSolBalance>
          <Sendtoken></Sendtoken>
          <SignMessage></SignMessage>
          </div>
          
        </WalletModalProvider>
      </WalletProvider>
    </ConnectionProvider>
  )
}

export default App
