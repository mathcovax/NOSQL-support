import { MongoClient } from "mongodb";

const client = new MongoClient(process.env.MONGO_URL!);

try {
  await client.connect();

  const products = client.db("marketplace").collection("products");
  
  await products.updateOne(
    { name: "Laptop Pro 14" },
    { $set: { "stock.quantity": 8 } },
  );

  const result = await products.findOne({ name: "Laptop Pro 14" });

  console.log(result);
} finally {
  await client.close();
}
