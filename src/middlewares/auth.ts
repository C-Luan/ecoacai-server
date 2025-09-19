import { NextFunction, Request, Response } from "express";
import { prismaClient } from "../database/prismaClient";
import { admin } from "../firebase";

export async function AuthMiddleware(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  const authorization = req.headers.authorization;
  let token: string | undefined = undefined;

  // Extrai o token do cabeçalho Authorization
  if (authorization && authorization.startsWith("Bearer ")) {
    token = authorization.split(" ")[1];
  }

  // Se o token não estiver no cabeçalho, procura na query string
  if (!token) {
    const tokenQuery = req.query.token;
    if (typeof tokenQuery === "string" && tokenQuery.length > 0) {
      token = tokenQuery;
    }
  }

  // Se não houver token, retorna erro
  if (!token) {
    res.status(401).json({ error: "Token de autenticação não fornecido." });
    return;
  }

  try {
    // 1. Verifica se o token está na blacklist
    const tokenExpirado = await prismaClient.blacklist.findUnique({
      where: { tokenexpirado: token },
    });

    if (tokenExpirado) {
      res.status(401).json({ error: "Token expirado ou revogado." });
      return;
    }

    // 2. Valida o token com o Firebase Admin SDK
    const decodedToken = await admin.auth().verifyIdToken(token);
    const firebaseUid = decodedToken.uid;

    // 3. Busca o usuário no banco de dados local com o ID do Firebase
    const usuario = await prismaClient.usuario.findUnique({
      where: { firebaseUid },
    });

    if (!usuario) {
      res.status(401).json({ error: "Usuário não encontrado." });
      return;
    }

    // 4. Adiciona os IDs do usuário à requisição e passa para a próxima middleware
    req.uuid = usuario.id;
    req.prefeituraId = usuario.prefeituraId;
    next();
  } catch (error: any) {
    // Trata erros específicos do Firebase e outros erros
    if (
      error.code === "auth/argument-error" ||
      error.code === "auth/id-token-expired"
    ) {
      res.status(401).json({ error: "Token inválido ou expirado." });
    } else {
      console.error("Erro de autenticação:", error);
      res.status(500).json({ error: "Erro interno do servidor." });
    }
    return;
  }
}
