const { initializeApp } = require("firebase/app");
const { getDatabase, ref, remove } = require("firebase/database");

const firebaseConfig = {
  apiKey: "AIzaSyC4JwXcrLwHWrCSvHi4U3uTlSbrxXRELjA",
  authDomain: "sensitive-data-checker.firebaseapp.com",
  projectId: "sensitive-data-checker",
  storageBucket: "sensitive-data-checker.firebasestorage.app",
  messagingSenderId: "793190711941",
  appId: "1:793190711941:web:c6ac990b2bf759bbcb9fec",
  measurementId: "G-ZK4YK5ZHZ0",
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

async function deleteEntry(path) {
  if (typeof path !== "string" || path.trim() === "") {
    throw new Error("deleteEntry expects a non-empty string path");
  }

  await remove(ref(db, path));
}

async function main() {
  await deleteEntry("mm_provider/RRD");
}

main().then(() => {
  console.log("done");
  // Remove process.exitCode assignment to allow normal command termination
}).catch((err) => {
  console.error(err);
  process.exitCode = 1;
});