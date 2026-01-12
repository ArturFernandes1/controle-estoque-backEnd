import { Router } from "express";
import {
  getAllEquipment,
  createEquipment,
  deleteEquipment,
  updateEquipment
} from "../controllers/equipment.controller.js";

const router = Router();

// GET - listar todos os equipamentos
router.get("/", getAllEquipment);

// POST - criar novo equipamento
router.post("/", createEquipment);

// DELETE - deletar equipamento por ID
router.delete("/:id", deleteEquipment);

// PUT - atualizar equipamento por ID
router.put("/:id", updateEquipment);
export default router;
