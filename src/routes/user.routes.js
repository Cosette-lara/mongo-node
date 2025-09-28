import express from "express";
import userController from "../controllers/userController.js";

const router = express.Router();

// listar usuarios
router.get("/", userController.getAll);

// formulario nuevo usuario
router.get("/new", userController.createForm);

// guardar usuario
router.post("/", userController.create);

// formulario editar usuario
router.get("/edit/:id", userController.editForm);

// actualizar usuario
router.post("/update/:id", userController.update);

// eliminar usuario
router.post("/delete/:id", userController.delete);

export default router;
