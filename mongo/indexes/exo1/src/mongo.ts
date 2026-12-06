import { MongoClient } from "mongodb";

const client = new MongoClient(process.env.MONGO_URL!);

try {
  await client.connect();

  const products = client.db("marketplace").collection("products");

  await products.createIndex({ "categories.id": 1 });

  const filter = { "categories.id": "accessories" };
  const result = await products.find(filter).toArray();
  const explanation = await products.find(filter).explain("executionStats");
  console.dir(explanation, { depth: null });
  
  const indexedExplanation = await products.find(filter)
    .hint({ "categories.id": 1 })
    .explain("executionStats");
  console.dir(indexedExplanation, { depth: null });

  console.log(result);
} finally {
  await client.close();
}
