
import { ethers } from "ethers";
import contractArtifact from "./abi/GaleriKarya.json";

export const CONTRACT_ADDRESS =
  import.meta.env.VITE_CONTRACT_ADDRESS;

export const CHAIN_MODE =
  import.meta.env.VITE_CHAIN_MODE || "localhost";

export const CHAIN_ID = BigInt(
  CHAIN_MODE === "sepolia"
    ? import.meta.env.VITE_SEPOLIA_CHAIN_ID || "11155111"
    : import.meta.env.VITE_LOCAL_CHAIN_ID || "31337"
);

export const CONTRACT_ABI = contractArtifact.abi;

export const RPC_URL =
  CHAIN_MODE === "sepolia"
    ? import.meta.env.VITE_SEPOLIA_RPC_URL
    : import.meta.env.VITE_LOCAL_RPC_URL ||
      "http://127.0.0.1:8545";

// ========================================
// PROVIDER READ-ONLY UNTUK EXPLORE
// ========================================

let readOnlyProvider = null;

export function getReadOnlyProvider() {
  if (!RPC_URL) {
    throw new Error("RPC URL belum dikonfigurasi.");
  }

  if (!readOnlyProvider) {
    readOnlyProvider = new ethers.JsonRpcProvider(
      RPC_URL,
      Number(CHAIN_ID)
    );
  }

  return readOnlyProvider;
}

// ========================================
// PROVIDER METAMASK UNTUK TRANSAKSI
// ========================================

export function getProvider() {
  if (!window.ethereum) {
    throw new Error("MetaMask tidak ditemukan.");
  }

  return new ethers.BrowserProvider(window.ethereum);
}

// ========================================
// VALIDASI KONFIGURASI
// ========================================

export function validateConfig() {
  if (!CONTRACT_ADDRESS) {
    throw new Error("VITE_CONTRACT_ADDRESS belum dikonfigurasi.");
  }

  if (!ethers.isAddress(CONTRACT_ADDRESS)) {
    throw new Error("Alamat smart contract tidak valid.");
  }
}

// ========================================
// WALLET
// ========================================

export async function getWallet(request = false) {
  const currentProvider = getProvider();

  const accounts = await currentProvider.send(
    request ? "eth_requestAccounts" : "eth_accounts",
    []
  );

  if (!accounts || accounts.length === 0) {
    return null;
  }

  const signer = await currentProvider.getSigner();

  return {
    provider: currentProvider,
    signer,
    account: await signer.getAddress()
  };
}

// ========================================
// VALIDASI NETWORK
// ========================================

export async function checkNetwork(
  currentProvider = getProvider()
) {
  const network = await currentProvider.getNetwork();

  if (network.chainId !== CHAIN_ID) {
    throw new Error(
      `Jaringan salah. Gunakan ${
        CHAIN_MODE === "sepolia"
          ? "Sepolia"
          : "Hardhat Local"
      } dengan Chain ID ${CHAIN_ID}.`
    );
  }

  return network;
}

// ========================================
// SMART CONTRACT
// ========================================

export function getContract(
  connection = getReadOnlyProvider()
) {
  validateConfig();

  return new ethers.Contract(
    CONTRACT_ADDRESS,
    CONTRACT_ABI,
    connection
  );
}

// ========================================
// EVENT METAMASK
// ========================================

export function setupWalletListeners() {
  if (!window.ethereum) return;

  if (window.__gkmWalletListenersInitialized) return;

  window.__gkmWalletListenersInitialized = true;

  window.ethereum.on("accountsChanged", () => {
    window.location.reload();
  });

  window.ethereum.on("chainChanged", () => {
    window.location.reload();
  });
}
