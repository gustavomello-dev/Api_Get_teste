import express from "express";
import axios from "axios";
import rateLimit from "express-rate-limit";

const app = express();

const limiter = rateLimit({
    windowMs: 60 * 1000, // 1 minuto
    max: 10, // 10 requisições
    message:
        "Muitas requisições, tente novamente depois. Gustavo De Mello RGM 2518779",
});

app.use(limiter);
app.use(express.json());

app.get("/", async (req, res) => {
    await res.send("Olá Gustavo RA 2518779");
});

app.listen(3005, () => {
    console.log("Servidor ON");
});
