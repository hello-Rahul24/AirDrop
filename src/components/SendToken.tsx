import { useConnection, useWallet } from "@solana/wallet-adapter-react";
import { useState } from "react";
import {
  LAMPORTS_PER_SOL,
  PublicKey,
  SystemProgram,
  Transaction,
} from "@solana/web3.js";

export function Sendtoken() {
  const wallet = useWallet();
  const { connection } = useConnection();

  const [to, setTo] = useState<string | null>(null);
  const [amount, setAmount] = useState<number>(0);

 async function sendtoken() {
    const transaction = new Transaction();

    if (to && wallet.publicKey) {
      transaction.add(
        SystemProgram.transfer({
          fromPubkey: wallet.publicKey,
          toPubkey: new PublicKey(to),
          lamports: amount * LAMPORTS_PER_SOL,
        })
      );
    }
    await wallet.sendTransaction(transaction, connection);
    alert("Sent " + amount + " SOL to " + to);
  }

  return (
    <>
      <div>
        <input
          onChange={(e) => {
            setTo(e.target.value);
          }}
          type="text"
          placeholder="to"
        />
        <input
          onChange={(e) => {
            setAmount(Number(e.target.value));
          }}
          type="text"
          name="amount"
        />
      </div>
      <div>
        <button onClick={sendtoken}>Send</button>
      </div>
    </>
  );
}
