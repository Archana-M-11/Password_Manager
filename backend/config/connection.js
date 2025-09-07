import { MongoClient } from "mongodb";

let db = null; // will store the db instance

export async function connect() {
  const url = "mongodb://localhost:27017";
  const dbName = "password";

  // create a new client and connect
  const client = new MongoClient(url);

  await client.connect();   // 👈 important step
  console.log("✅ Connected to MongoDB");

  db = client.db(dbName);
  return db;
}

export function getDb() {
  if (!db) {
    throw new Error("❌ Database not connected! Call connect() first.");
  }
  return db;
}
