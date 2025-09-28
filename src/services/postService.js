import Post from "../models/Post.js";

class PostService {
  async getPosts() {
    return await Post.find().populate("user");
  }

  async getPostById(id) {
    return await Post.findById(id).populate("user");
  }

  async createPost(userId, data) {
    return await Post.create({ ...data, user: userId });
  }

  async updatePost(id, data) {
    return await Post.findByIdAndUpdate(id, data, { new: true });
  }

  async deletePost(id) {
    return await Post.findByIdAndDelete(id);
  }
}

export default new PostService();
