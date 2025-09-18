const express = require("express");

const app = express();
const PORT = 4000;

app.use(express.json());

// Base de données simulée (vide au départ)
let juices = [];

// Lire tous les jus
app.get("/api/juices", (req, res) => res.json(juices));

// Lire un jus par ID
app.get("/api/juices/:id", (req, res) => {
  const juice = juices.find(j => j.id === parseInt(req.params.id));
  juice ? res.json(juice) : res.status(404).json({ message: "Jus introuvable" });
});

app.post("/api/juices", (req, res) => {
    const { name, price, description, ingredients } = req.body;
    if (!name || !price || !description || !ingredients) {
      return res.status(400).json({ message: "Merci de remplir tous les champs, y compris les ingrédients" });
    }
    const newJuice = {
      id: juices.length + 1,
      name,
      price,
      description,
      ingredients // <- nouveau champ
    };
    juices.push(newJuice);
    res.status(201).json(newJuice);
  });

  app.put("/api/juices/:id", (req, res) => {
    const juice = juices.find(j => j.id === parseInt(req.params.id));
    if (!juice) return res.status(404).json({ message: "Jus introuvable" });
  
    const { name, price, description, ingredients } = req.body;
    juice.name = name || juice.name;
    juice.price = price || juice.price;
    juice.description = description || juice.description;
    juice.ingredients = ingredients || juice.ingredients || [];

  
    res.json(juice);
  });
  

// Supprimer un jus
app.delete("/api/juices/:id", (req, res) => {
  juices = juices.filter(j => j.id !== parseInt(req.params.id));
  res.json({ message: "Jus supprimé ✅" });
});

// Lancer le serveur
app.listen(PORT, () => console.log(`🚀 API dispo sur http://localhost:${PORT}`));
