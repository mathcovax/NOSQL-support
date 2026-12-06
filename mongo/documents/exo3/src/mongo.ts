import { MongoClient } from "mongodb";

const client = new MongoClient(process.env.MONGO_URL!);

try {
  await client.connect();

  const products = client.db("marketplace").collection("products");

  // $set: { stock: { quantity: 8 } } remplacerait tout le sous-document
  // stock et supprimerait reserved et warehouse. La notation pointée les conserve.
  // Le seed génère les _id : on cible ici le produit par son nom.
  await products.updateOne(
    { name: "Laptop Pro 14" },
    { $set: { "stock.quantity": 8 } },
  );

  const result = await products.findOne({ name: "Laptop Pro 14" });

  console.log(result);
} finally {
  await client.close();
}
