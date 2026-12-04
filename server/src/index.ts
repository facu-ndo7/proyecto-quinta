import express from "express";
import type { Express, Request, Response } from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app: Express = express();
const PORT = process.env.PORT

app.use(cors());
app.use(express.json());


app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});