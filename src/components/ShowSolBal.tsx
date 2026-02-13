import { useConnection, useWallet } from "@solana/wallet-adapter-react";
import { LAMPORTS_PER_SOL } from "@solana/web3.js";
import { useState } from "react";

export function ShowSolBalance() {
    const { connection } = useConnection();
    const wallet = useWallet();

    const [balance, setBalance] = useState<number | null>(null);

    
        async function getBalance() {
            if (wallet.publicKey) {
                const lamports = await connection.getBalance(wallet.publicKey);
                setBalance(lamports / LAMPORTS_PER_SOL);
            }
        }

    

    return (
        <div>
            <button onClick={getBalance}>SOL Balance:</button>
            <div>
                {balance !== null ? balance : "Wallet not connected"}
            </div>
        </div>
    );
}
