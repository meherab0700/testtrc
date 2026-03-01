"use client";

import { useState } from "react";
import SignClient from "@walletconnect/sign-client";
import { WalletConnectModal } from "@walletconnect/modal";
import TronWeb from "tronweb";

const projectId = "6aadf7143ea0ab3cf3a4d6d09cf11a43";

export default function Home() {
  const [address, setAddress] = useState("");
  const [loading, setLoading] = useState(false);

  const connectWalletConnect = async () => {
    try {
      setLoading(true);

      const signClient = await SignClient.init({
        projectId,
        metadata: {
          name: "TRON dApp",
          description: "TRON QR Connect",
          url: "http://localhost:3000",
          icons: [],
        },
      });

      const { uri, approval } = await signClient.connect({
        requiredNamespaces: {
          tron: {
            methods: ["tron_signTransaction"],
            chains: ["tron:mainnet"],
            events: [],
          },
        },
      });

      if (uri) {
        const modal = new WalletConnectModal({
          projectId,
        });

        modal.openModal({ uri });
      }

      const session = await approval();

      const account = session.namespaces.tron.accounts[0];
      const walletAddress = account.split(":")[2];

      setAddress(walletAddress);
      setLoading(false);

    } catch (error) {
      console.error(error);
      setLoading(false);
      alert("Connection failed");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "120px" }}>
      <h2>TRON WalletConnect (QR)</h2>

      <button
        onClick={connectWalletConnect}
        style={{
          padding: "12px 25px",
          background: "black",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer"
        }}
      >
        {loading ? "Opening QR..." : "Connect via QR"}
      </button>

      {address && (
        <p style={{ marginTop: "30px" }}>
          Connected: {address}
        </p>
      )}
    </div>
  );
}