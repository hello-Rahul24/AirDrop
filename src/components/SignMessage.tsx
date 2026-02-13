import { useState } from "react"
import { ed25519 } from '@noble/curves/ed25519';
import { useWallet } from '@solana/wallet-adapter-react';
import bs58 from 'bs58';
import React from 'react';


export function SignMessage(){
    const { publicKey, signMessage } = useWallet();
    const [message, setMessage] = useState<string| null>(null);


   async function signature(){
        if(!message){
            throw new Error('Wallet not connected!');
        }
        if(!signMessage){
            throw new Error('Wallet does not support message signing!');
        }
        const encodedMessage = new TextEncoder().encode(message);
        const signature = await signMessage(encodedMessage);
        if(publicKey){
            if (!ed25519.verify(signature, encodedMessage, publicKey.toBytes())) throw new Error('Message signature invalid!');
        }
        
        alert(`Message signature: ${bs58.encode(signature)}`);
    }

    return(
        <div>
            <input onChange={(e)=> {setMessage(e.target.value)}} type="text" placeholder="enter your message" />
            <button onClick={signature}>SignMessage</button>
        </div>
    )
}