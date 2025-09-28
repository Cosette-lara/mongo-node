import User from "../models/User.js";

class UserController {

 async getAll(req, res) {
    try {
      const users = await User.find();
      res.render("users", { users });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async createForm(req, res) {
    res.render("createUser");
  }

  async create(req, res) {
  try {
    const { name, lastName, email, age, phoneNumber, password } = req.body;
    await User.create({ name, lastName, email, age, phoneNumber, password });
    res.redirect("/users");
  } catch (error) {
    console.error("❌ Error al crear usuario:", error.message);
    res.status(400).send("Error al crear usuario: " + error.message);
  }
}


  async editForm(req, res) {
    try {
      const user = await User.findById(req.params.id);
      if (!user) return res.status(404).send("Usuario no encontrado");
      res.render("editUser", { user });
    } catch (error) {
      res.status(500).send("Error al cargar formulario de edición");
    }
  }

  async update(req, res) {
    try {
      const { name, email } = req.body;
      await User.findByIdAndUpdate(req.params.id, { name, email });
      res.redirect("/users");
    } catch (error) {
      res.status(400).send("Error al actualizar usuario");
    }
  }

  async delete(req, res) {
    try {
      await User.findByIdAndDelete(req.params.id);
      res.redirect("/users");
    } catch (error) {
      res.status(400).send("Error al eliminar usuario");
    }
  }
}

export default new UserController();

