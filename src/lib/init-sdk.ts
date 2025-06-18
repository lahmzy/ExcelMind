// import { loadAgoraSDK } from "./agora-sdk";

// // Initialize Agora SDK with proper error handling
// export async function initializeAgora() {
//   try {
//     // Only run in browser environment
//     if (typeof window === "undefined") {
//       console.warn("Agora SDK initialization skipped in server environment");
//       return null;
//     }

//     // Load the appropriate SDK
//     const { AgoraEduSDK } = await loadAgoraSDK();

//     if (!AgoraEduSDK) {
//       throw new Error("Failed to load Agora SDK");
//     }

//     // Return the initialized SDK
//     return AgoraEduSDK;
//   } catch (error) {
//     console.error("Error initializing Agora SDK:", error);
//     throw error;
//   }
// }
