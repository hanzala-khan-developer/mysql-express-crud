const express = require("express");
const userRoutes = require("./userRoutes");

const app = express();

app.set("view engine", "ejs");
app.use(express.json());

// "/" route yahan 404 handler se PEHLE hona chahiye
app.get("/", (req, res) => {
  res.render("index");
});

app.use("/api/users", userRoutes);

// Yeh hamesha sab se neeche (aakhir mein) hota hai
app.use((req, res) => {
  res.status(404).json({ message: "Route nahi mila." });
});

app.listen(3000, () => {
  console.log("Server chal raha hai: http://localhost:3000");
});
