import { MongoClient } from "mongodb";

const baseUri = process.env.ATLAS_URI;

if (!baseUri) {
  throw new Error("ATLAS_URI is missing. Check that your .env file is inside api-server/api-server.");
}

const client = new MongoClient(baseUri, {
  tls: true,
  tlsAllowInvalidCertificates: true,
});

await client.connect();

const db = client.db("hero_archive");

console.log("MongoDB connected successfully");

export default db;