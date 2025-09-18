const express = require("express");

const app = express();
const PORT = process.env.PORT || 4000;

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
  const { id, name, price, description, ingredients } = req.body;
  if (!name || price === undefined || !description || !ingredients) {
    return res.status(400).json({ message: "Merci de remplir tous les champs, y compris les ingrédients" });
  }

  let newId;
  if (id !== undefined) {
    const parsedId = parseInt(id);
    if (Number.isNaN(parsedId) || parsedId <= 0) {
      return res.status(400).json({ message: "L'id doit être un entier positif" });
    }
    if (juices.some(j => j.id === parsedId)) {
      return res.status(409).json({ message: "Un jus avec cet id existe déjà" });
    }
    newId = parsedId;
  } else {
    const maxId = juices.reduce((max, j) => Math.max(max, j.id), 0);
    newId = maxId + 1;
  }

  const newJuice = {
    id: newId,
    name,
    price,
    description,
    ingredients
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
