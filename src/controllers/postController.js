import postService from "../services/postService.js";
import User from "../models/User.js";

class PostController {
  // 👉 Listar todos los posts
  async getAll(req, res) {
    try {
      const posts = await postService.getPosts();
      res.render("posts", { posts });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  // 👉 Formulario para crear post
  async createForm(req, res) {
    try {
      const users = await User.find(); // lista de usuarios
      res.render("createPost", { users });
    } catch (error) {
      res.status(500).send("Error al cargar formulario");
    }
  }

  // 👉 Guardar post nuevo
  async create(req, res) {
    try {
      const { userId, title, content, hashtags, imageUrl } = req.body;
      await postService.createPost(userId, {
        title,
        content,
        hashtags: hashtags ? hashtags.split(",").map(tag => tag.trim()) : [],
        imageUrl
      });
      res.redirect("/posts");
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  // 👉 Formulario para editar post
  async editForm(req, res) {
    try {
      const post = await postService.getPostById(req.params.id);
      const users = await User.find();
      res.render("editPost", { post, users });
    } catch (error) {
      res.status(404).send("Post no encontrado");
    }
  }

  // 👉 Actualizar post
  async update(req, res) {
    try {
      const { title, content, hashtags, imageUrl, userId } = req.body;
      await postService.updatePost(req.params.id, {
        title,
        content,
        hashtags: hashtags ? hashtags.split(",").map(tag => tag.trim()) : [],
        imageUrl,
        user: userId,
        updatedAt: new Date()
      });
      res.redirect("/posts");
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  // 👉 Eliminar post
  async delete(req, res) {
    try {
      await postService.deletePost(req.params.id);
      res.redirect("/posts");
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }
}

export default new PostController();

