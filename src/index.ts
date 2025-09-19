import dotenv from "dotenv";
import cors, { CorsOptions } from "cors";
import serviceAccount from "../seviceacount.json";
import express from "express";
import http from "http";
import { router as mainRouter } from "./routes/mainroutes"; // Seu arquivo router principal já existente
import { admin } from "./firebase";

const app = express();
const server = http.createServer(app);

const corsOptions: CorsOptions = {
  origin: (
    origin: string | undefined,
    callback: (err: Error | null, allow?: boolean) => void
  ) => {
    if (
      !origin ||
      origin.startsWith("http://localhost") ||
      // origin.startsWith("http://127.0.0.1") ||
      // origin.startsWith("http://192.168.") ||
      origin.startsWith("http://191.252.202.110")
    ) {
      callback(null, true);
    } else {
      console.log("Bloqueado por CORS:", origin);
      callback(new Error("Not allowed by CORS"));
    }
  },
  credentials: true,
  methods: ["GET", "POST", "OPTIONS", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"],
};

// Aplicar o CORS com as opções configuradas
app.use(cors(corsOptions));
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount as any),
});
// Configurações adicionais (cabecalhos e body parser)
app.use(express.json({ limit: "50mb" }));
// Configure middlewares, etc
app.use(express.json());

// Usar as outras rotas da aplicação
app.use(mainRouter);

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));

dotenv.config();
