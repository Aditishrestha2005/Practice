import express from "express";
import userRoutes from "./routes/user.routes";

const app = express();

// body parser is built-in
app.use(express.json());

app.use("/api/users", userRoutes);

const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
