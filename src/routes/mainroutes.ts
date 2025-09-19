import { Router } from "express";
import { loginController } from "../controllers/login/authController";
import { AuthMiddleware } from "../middlewares/auth";

// Controllers de CategoriaServico
import { createCategoriaServico } from "../controllers/categoria_servico/create.controller";
import {
  getCategoriasServicoByProdutora,
  getCategoriaServicoById,
} from "../controllers/categoria_servico/read.controller";
import { updateCategoriaServico } from "../controllers/categoria_servico/update.controller";
import { deleteCategoriaServico } from "../controllers/categoria_servico/delete.controller";
// import { createAgendamentoController } from "../controllers/agendamento/createagendamento.controller";
// import { readAgendamentosMensalController } from "../controllers/agendamento/readagendamento.controller";
import { createEtapaProjeto } from "../controllers/etapaprojeto/create.controller";
import { getEtapaprojetobyUsuario } from "../controllers/etapaprojeto/read.controller";
import { createClienteController } from "../controllers/cliente/createcliente.controller";
import { readClientesController } from "../controllers/cliente/readcliente.controller";
import {
  getProjetoById,
  getProjetos,
} from "../controllers/projeto/read.controller";
import { createProjeto } from "../controllers/projeto/create.controller";
import { updateProjeto } from "../controllers/projeto/update.controller";
import { deleteProjeto } from "../controllers/projeto/delete.controller";
// Controllers de Serviço
import { createServico } from "../controllers/servicos/create.controller";
import {
  getServicos,
  getServicoById,
} from "../controllers/servicos/read.controller";
import { updateServico } from "../controllers/servicos/update.controller";
import { deleteServico } from "../controllers/servicos/delete.controller";
import { createMembroEquipe } from "../controllers/equipe/create.controller";
import {
  buscarMembroPorId,
  listarMembrosEquipe,
} from "../controllers/equipe/read.controller";
import { deletarMembroEquipe } from "../controllers/equipe/delete.controller";
import {
  atualizarMembroEquipe,
  favoritarMembroEquipe,
} from "../controllers/equipe/update.controller";
import { criarEquipamento } from "../controllers/equipamento/create.controller";
import { deletarEquipamento } from "../controllers/equipamento/delete.controller";
import { listarEquipamentos } from "../controllers/equipamento/read.controller";
import {
  atualizarEquipamento,
  favoritarEquipamento,
} from "../controllers/equipamento/update.controller";

const router = Router();

// Rota pública
router.post("/login", loginController);

// Middleware de autenticação aplicado a todas as rotas abaixo
router.use(AuthMiddleware);

// Categorias de Serviço
router.post("/categorias", createCategoriaServico);
router.get("/categorias", getCategoriasServicoByProdutora);
router.get("/categorias/:id", getCategoriaServicoById);
router.put("/categorias/:id", updateCategoriaServico);
router.delete("/categorias/:id", deleteCategoriaServico);

// //Agendamentos
// router.post("/agendamentos", createAgendamentoController);
// router.get("/agendamentos", readAgendamentosMensalController);

//EtapaProjeto
router.post("/etapaprojeto", createEtapaProjeto);
router.get("/etapaprojeto", getEtapaprojetobyUsuario);

//Clientes
router.post("/clientes", createClienteController);
router.get("/clientes", readClientesController.simple);
router.get("/clientes/withProjects", readClientesController.withProjects);
router.get("/clientes/withTotal", readClientesController.withTotal);
// GET /projetos → Lista todos os projetos do usuário autenticado
router.get("/projetos", getProjetos);

// GET /projetos/:id → Retorna um projeto específico (se pertencer ao usuário)
router.get("/projetos/:id", getProjetoById);

// POST /projetos → Cria um novo projeto
router.post("/projetos", createProjeto);

// PUT /projetos/:id → Atualiza um projeto (se pertencer ao usuário)
router.put("/projetos/:id", updateProjeto);

// DELETE /projetos/:id → Remove um projeto (se pertencer ao usuário)
router.delete("/projetos/:id", deleteProjeto);

// Serviços
router.get("/servicos", getServicos); // Lista todos os serviços do usuário
router.get("/servicos/:id", getServicoById); // Retorna um serviço específico
router.post("/servicos", createServico); // Cria um novo serviço
router.put("/servicos/:id", updateServico); // Atualiza um serviço existente
router.delete("/servicos/:id", deleteServico); // Remove um serviço

//membros
router.post("/membro", createMembroEquipe);
router.get("/membro", listarMembrosEquipe);
router.get("/membro/:uuid", buscarMembroPorId);
router.put("/membro/:uuid", atualizarMembroEquipe);
router.put("/membro/favoritar/:uuid", favoritarMembroEquipe);
router.delete("/membro/:uuid", deletarMembroEquipe);

//equipamentos
router.post("/equipamento", criarEquipamento);
router.get("/equipamento", listarEquipamentos);
router.put("/equipamento/:id", atualizarEquipamento);
router.delete("/equipamento/:id", deletarEquipamento);
router.put("/equipamento/favoritar/:id", favoritarEquipamento);
export { router };
