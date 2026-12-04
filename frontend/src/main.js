
import { ethers } from "ethers";

import {
  CHAIN_MODE,
  getReadOnlyProvider,
  getWallet,
  checkNetwork,
  getContract,
  setupWalletListeners
} from "./wallet.js";

// ========================================
// 1. ELEMEN HTML
// ========================================

const connectButton = document.getElementById("connectWallet");
const walletAddress = document.getElementById("walletAddress");
const networkStatus = document.getElementById("networkStatus");

const galleryGrid = document.getElementById("galleryGrid");
const galleryInfo = document.getElementById("galleryInfo");
const refreshGalleryButton = document.getElementById("refreshGallery");

// ========================================
// 2. VARIABEL
// ========================================

let provider = null;
let contract = null;
let account = null;
let creatorRegistration = null;

let isLoadingGallery = false;

// Cache metadata selama halaman masih terbuka.
const metadataCache = new Map();

const BACKEND_URL =
  import.meta.env.VITE_BACKEND_URL || "http://127.0.0.1:8000";

// Batas permintaan bersamaan.
const ARTWORK_BATCH_SIZE = 5;

// ========================================
// 3. UTILITAS
// ========================================

function showInfo(message) {
  if (galleryInfo) {
    galleryInfo.textContent = message;
  }
}

function shortAddress(address) {
  if (!address) return "";

  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

function ipfsToHttp(uri) {
  if (!uri) return "";

  if (uri.startsWith("ipfs://")) {
    const cid = uri
      .replace(/^ipfs:\/\/\/?/, "")
      .split("/")[0];

    const remainingPath = uri
      .replace(/^ipfs:\/\/\/?/, "")
      .split("/")
      .slice(1)
      .join("/");

    return `https://gateway.pinata.cloud/ipfs/${cid}${
      remainingPath ? `/${remainingPath}` : ""
    }`;
  }

  return uri;
}

function getArtworkId(value) {
  return Number(value);
}

// ========================================
// 4. PEMERIKSAAN STATUS CREATOR
// ========================================

async function checkCreatorRegistration(address) {
  const response = await fetch(
    `${BACKEND_URL}/api/creators/registration-status?wallet_address=${encodeURIComponent(address)}`
  );

  if (!response.ok) {
    throw new Error(
      "Gagal memeriksa status pendaftaran Creator."
    );
  }

  creatorRegistration = await response.json();

  return creatorRegistration;
}

function isApprovedCreator() {
  return (
    creatorRegistration?.registered === true &&
    creatorRegistration?.registration?.status?.toLowerCase() === "approved"
  );
}

function redirectToRegister() {
  window.location.href = "/register.html";
}

// ========================================
// 5. UI WALLET
// ========================================

function updateWalletUI(address) {
  if (walletAddress) {
    walletAddress.textContent = address
      ? shortAddress(address)
      : "";
  }

  if (connectButton) {
    if (!address) {
      connectButton.textContent = "Hubungkan Wallet";
    } else if (isApprovedCreator()) {
      connectButton.textContent = shortAddress(address);
    } else {
      connectButton.textContent = "Hubungkan Wallet";
    }
  }

  if (networkStatus) {
    networkStatus.textContent = address
      ? `${CHAIN_MODE === "sepolia" ? "Sepolia" : "Hardhat Local"} • Connected`
      : "Galeri publik";

    networkStatus.classList.toggle(
      "connected",
      Boolean(address)
    );
  }
}

// ========================================
// 6. INISIALISASI RPC
// TIDAK MEMBUTUHKAN METAMASK
// ========================================

async function initializePublicGallery() {
  try {
    showInfo("Menghubungkan ke blockchain...");

    provider = getReadOnlyProvider();

    await checkNetwork(provider);

    contract = getContract(provider);

    console.log("Public RPC connected");
    console.log("Contract:", contract.target);

    await loadGallery();

    return true;

  } catch (error) {
    console.error(
      "Public gallery initialization error:",
      error
    );

    showInfo(
      error.shortMessage ||
      error.message ||
      "Gagal terhubung ke blockchain."
    );

    return false;
  }
}

// ========================================
// 7. INISIALISASI WALLET OPSIONAL
// ========================================

async function initializeWallet(request = false) {
  try {
    const wallet = await getWallet(request);

    if (!wallet) {
      account = null;
      creatorRegistration = null;

      updateWalletUI(null);

      return false;
    }

    const walletProvider = wallet.provider;

    account = wallet.account;

    await checkNetwork(walletProvider);

    await checkCreatorRegistration(account);

    updateWalletUI(account);

    console.log("Wallet connected:", account);

    return true;

  } catch (error) {
    console.error(
      "Wallet initialization error:",
      error
    );

    if (request) {
      throw error;
    }

    account = null;
    creatorRegistration = null;

    updateWalletUI(null);

    return false;
  }
}

// ========================================
// 8. TOMBOL HUBUNGKAN WALLET
// ========================================

if (connectButton) {
  connectButton.addEventListener("click", async () => {
    connectButton.disabled = true;

    try {
      if (account) {
        await checkCreatorRegistration(account);

        updateWalletUI(account);

        if (!isApprovedCreator()) {
          redirectToRegister();
        }

        return;
      }

      const connected = await initializeWallet(true);

      if (!connected) {
        return;
      }

      if (!isApprovedCreator()) {
        redirectToRegister();
      }

    } catch (error) {
      console.error(
        "Wallet connection error:",
        error
      );

      showInfo(
        error.shortMessage ||
        error.message ||
        "Gagal menghubungkan wallet."
      );

    } finally {
      connectButton.disabled = false;
    }
  });
}

// ========================================
// 9. EVENT WALLET
// ========================================

setupWalletListeners();

// ========================================
// 10. MEMBACA METADATA IPFS
// DENGAN CACHE FRONTEND
// ========================================

async function getArtworkMetadata(uri) {
  if (!uri) {
    throw new Error("Metadata URI kosong.");
  }

  const cid = uri
    .replace(/^ipfs:\/\/\/?/, "")
    .split("/")[0];

  // Gunakan metadata yang sudah pernah dimuat.
  if (metadataCache.has(cid)) {
    return metadataCache.get(cid);
  }

  const request = (async () => {
    const response = await fetch(
      `${BACKEND_URL}/api/ipfs/metadata/${encodeURIComponent(cid)}`
    );

    if (!response.ok) {
      throw new Error(
        `Gagal mengambil metadata: HTTP ${response.status}`
      );
    }

    return await response.json();
  })();

  // Simpan Promise agar permintaan CID yang sama
  // tidak berjalan berulang secara bersamaan.
  metadataCache.set(cid, request);

  try {
    const metadata = await request;

    metadataCache.set(cid, metadata);

    return metadata;

  } catch (error) {
    // Hapus cache jika gagal agar bisa dicoba kembali.
    metadataCache.delete(cid);

    throw error;
  }
}

// ========================================
// 11. MEMBUAT KARTU KARYA
// ========================================

function createArtworkCard(artwork, metadata) {
  const card = document.createElement("article");

  card.className = "artwork-card";
  card.tabIndex = 0;
  card.setAttribute("role", "link");

  const artworkName =
    metadata.name || `Karya #${artwork.tokenId}`;

  card.setAttribute(
    "aria-label",
    `Lihat detail ${artworkName}`
  );

  const openDetail = () => {
    window.location.href =
      `/artwork-detail.html?id=${artwork.artworkId}`;
  };

  card.addEventListener("click", openDetail);

  card.addEventListener("keydown", (event) => {
    if (
      event.key === "Enter" ||
      event.key === " "
    ) {
      event.preventDefault();
      openDetail();
    }
  });

  // Gambar
  const image = document.createElement("img");

  image.className = "artwork-image";
  image.src = ipfsToHttp(metadata.image);
  image.alt = artworkName;
  image.loading = "lazy";
  image.decoding = "async";

  // Fallback jika gateway Pinata gagal.
  image.onerror = () => {
    if (
      image.dataset.fallbackUsed === "true"
    ) {
      image.alt = "Gambar tidak dapat dimuat";
      return;
    }

    image.dataset.fallbackUsed = "true";

    const imageURI = metadata.image || "";

    if (imageURI.startsWith("ipfs://")) {
      const cidPath = imageURI.replace(
        /^ipfs:\/\/\/?/,
        ""
      );

      image.src = `https://dweb.link/ipfs/${cidPath}`;
    } else {
      image.alt = "Gambar tidak dapat dimuat";
    }
  };

  // Konten kartu
  const content = document.createElement("div");

  content.className = "artwork-content";

  // Kategori
  const category = document.createElement("span");

  category.className = "artwork-category";
  category.textContent = artwork.category;

  // Judul
  const title = document.createElement("h3");

  title.textContent = artworkName;

  // Deskripsi
  const description = document.createElement("p");

  description.textContent =
    metadata.description || "Tidak ada deskripsi.";

  // Creator
  const creator = document.createElement("p");

  creator.className = "artwork-creator";

  creator.textContent =
    `Creator: ${metadata.creator || artwork.creator}`;

  // Token
  const token = document.createElement("span");

  token.className = "artwork-token";
  token.textContent = `NFT #${artwork.tokenId}`;

  // Detail
  const detailLink = document.createElement("span");

  detailLink.className = "artwork-detail-link";
  detailLink.textContent = "Lihat Detail Karya →";

  content.append(
    category,
    title,
    description,
    creator,
    token,
    detailLink
  );

  card.append(image, content);

  return card;
}

// ========================================
// 12. MEMBACA DATA SATU KARYA
// ========================================


async function loadArtwork(artworkId) {
  try {
    const data = await contract.getArtwork(artworkId);

    const artwork = {
      artworkId: getArtworkId(artworkId),
      creator: data.creator,
      category: data.category,
      metadataURI: data.metadataURI,
      status: Number(data.status),
      tokenId: Number(data.tokenId)
    };

    // Hanya karya berstatus Minted.
    if (artwork.status !== 1) {
      return {
        skipped: true
      };
    }

    let metadata = {};

    try {
      metadata = await getArtworkMetadata(
        artwork.metadataURI
      );
    } catch (metadataError) {
      console.warn(
        `Metadata karya #${artworkId} tidak tersedia:`,
        metadataError.message
      );

      // Gunakan data blockchain sebagai fallback.
      metadata = {
        name: `Karya #${artwork.tokenId}`,
        description: "Metadata IPFS tidak tersedia.",
        creator: artwork.creator,
        image: ""
      };
    }

    return {
      artworkId,
      card: createArtworkCard(artwork, metadata)
    };

  } catch (error) {
    console.error(
      `Gagal membaca blockchain karya #${artworkId}:`,
      error
    );

    return {
      error: true,
      artworkId
    };
  }
}


// ========================================
// 13. MEMUAT EXPLORE GALLERY
// TANPA METAMASK
// ========================================

async function loadGallery() {
  if (isLoadingGallery) {
    return;
  }

  if (!contract || !galleryGrid) {
    showInfo("Koneksi blockchain belum tersedia.");
    return;
  }

  isLoadingGallery = true;

  if (refreshGalleryButton) {
    refreshGalleryButton.disabled = true;
  }

  try {
    showInfo("Sedang memuat karya...");

    galleryGrid.replaceChildren();

    await checkNetwork(provider);

    const totalArtwork =
      Number(await contract.nextArtworkId()) - 1;

    if (totalArtwork <= 0) {
      showInfo("Belum ada karya di galeri.");
      return;
    }

    let displayedCount = 0;
    let failedCount = 0;

    // Membaca karya dalam batch.
    for (
      let start = 1;
      start <= totalArtwork;
      start += ARTWORK_BATCH_SIZE
    ) {
      const end = Math.min(
        start + ARTWORK_BATCH_SIZE - 1,
        totalArtwork
      );

      showInfo(
        `Memuat karya ${start}–${end} dari ${totalArtwork}...`
      );

      const artworkIds = Array.from(
        { length: end - start + 1 },
        (_, index) => start + index
      );

      // Tidak ada jeda buatan antarbatches.
      const results = await Promise.all(
        artworkIds.map(loadArtwork)
      );

      for (const result of results) {
        if (result.error) {
          failedCount++;
          continue;
        }

        if (result.skipped) {
          continue;
        }

        if (result.card) {
          galleryGrid.appendChild(result.card);
          displayedCount++;
        }
      }
    }

    if (
      displayedCount === 0 &&
      failedCount === 0
    ) {
      showInfo(
        "Belum ada karya NFT yang disetujui kurator."
      );

      return;
    }

    showInfo(
      `${displayedCount} karya NFT berhasil ditampilkan.` +
      (
        failedCount > 0
          ? ` ${failedCount} karya gagal dimuat.`
          : ""
      )
    );

  } catch (error) {
    console.error(
      "Gallery error:",
      error
    );

    showInfo(
      error.shortMessage ||
      error.message ||
      "Gagal memuat galeri."
    );

  } finally {
    isLoadingGallery = false;

    if (refreshGalleryButton) {
      refreshGalleryButton.disabled = false;
    }
  }
}

// ========================================
// 14. REFRESH GALERI
// ========================================

if (refreshGalleryButton) {
  refreshGalleryButton.addEventListener(
    "click",
    async () => {
      await loadGallery();
    }
  );
}

// ========================================
// 15. AUTO INITIALIZATION
// ========================================

// Galeri publik langsung dimuat melalui RPC.
// Tidak membutuhkan koneksi MetaMask.

updateWalletUI(null);

showInfo("Menyiapkan galeri publik...");

initializePublicGallery();

// Wallet hanya diperiksa secara opsional.
initializeWallet(false);
