import express from "express";
const app = express();
const PORT = 7000;
app.use(express.json());

const users = [
  { id: 1, name: "Ali" },
  { id: 2, name: "Ahmed" },
];

app.use((req, res, next) => {
  console.log("Request received");
  next();
});

app.get("/", (req, res) => {
  res.json({ message: "Welcome to Backend Assignment 1" });
});

app.get("/about", (req, res) => {
  res.json({ message: "About Page" });
});

app.get("/contact", (req, res) => {
  res.json({ message: "Contact Page" });
});

app.get("/users", (req, res) => {
  res.json(users);
});

app.get("/users/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const user = users.find((u) => u.id === id);
  if (user) {
    res.json(user);
  } else {
    res.status(404).json({ error: "User not found" });
  }
});

app.get("/search", (req, res) => {
  const name = req.query.name;
  res.json({ message: `Searching for ${name}` });
});

app.listen(PORT, () => {
  console.log(`Server running on port http://localhost:${PORT}`);
});
