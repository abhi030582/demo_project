import Post from "../models/Post.js";

export const createPost = async (req, res) => {
  const { title, body } = req.body;

  const post = await Post.create({
    title,
    body,
    author: req.user._id
  });

  res.status(201).json(post);
};

export const getPosts = async (req, res) => {
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;
  const skip = (page - 1) * limit;

  const posts = await Post.find()
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit)
    .populate("author", "name");

  res.json(posts);
};

export const getPostById = async (req, res) => {
  const post = await Post.findById(req.params.id)
    .populate("author", "name")
    .populate("comments.user", "name");

  if (!post) return res.status(404).json({ message: "Post not found" });

  res.json(post);
};

export const updatePost = async (req, res) => {
  const post = await Post.findById(req.params.id);

  if (!post) return res.status(404).json({ message: "Not found" });

  if (post.author.toString() !== req.user._id.toString()) {
    return res.status(403).json({ message: "Forbidden" });
  }

  post.title = req.body.title ?? post.title;
  post.body = req.body.body ?? post.body;

  const updated = await post.save();
  res.json(updated);
};

export const deletePost = async (req, res) => {
  const post = await Post.findById(req.params.id);

  if (!post) return res.status(404).json({ message: "Not found" });

  if (post.author.toString() !== req.user._id.toString()) {
    return res.status(403).json({ message: "Forbidden" });
  }

  await post.deleteOne();
  res.json({ message: "Post deleted" });
};

export const addComment = async (req, res) => {
  const post = await Post.findById(req.params.id);

  if (!post) return res.status(404).json({ message: "Post not found" });

  post.comments.push({
    user: req.user._id,
    content: req.body.content
  });

  await post.save();

  const updated = await Post.findById(req.params.id).populate("comments.user", "name");
  res.status(201).json(updated.comments);
};
