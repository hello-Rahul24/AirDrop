import { useState } from "react";
import { useConnection, useWallet } from "@solana/wallet-adapter-react";

export function Airdrop(){
    const [input, setInput] = useState<number>(0);
    const wallet = useWallet();
    const { connection } = useConnection();

    async function requestAirdrop(){
        if(wallet.publicKey){
            await connection.requestAirdrop(
                wallet.publicKey,
                input * 1_000_000_000
            );
            alert("airdrop sent succesfully");
        }
    }

    return(
        <div>
            <input
                type="number"
                placeholder="enter amount"
                onChange={(e)=>{
                    setInput(Number(e.target.value));
                }}
            />
            <button onClick={requestAirdrop}>
                AirDrop
            </button>
        </div>
    );
}
