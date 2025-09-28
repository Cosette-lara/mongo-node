import express from "express";
import postController from "../controllers/postController.js";


const router = express.Router();

router.get("/", postController.getAll);
router.get("/new", postController.createForm);
router.post("/", postController.create);
router.get("/edit/:id", postController.editForm);
router.post("/update/:id", postController.update);
router.post("/delete/:id", postController.delete);

export default router;
