import { MongoClient } from "mongodb";

const client = new MongoClient(process.env.MONGO_URL!);

try {
  await client.connect();

  const products = client.db("marketplace").collection("products");

  // Les deux conditions doivent concerner la même variante.
  const result = await products.find({
    variants: {
      $elemMatch: {
        price: { $lt: 1600 },
        stock: { $gt: 0 },
      },
    },
  }).toArray();

  console.log(result);
} finally {
  await client.close();
}
