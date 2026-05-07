const Post = require('../models/Post');

exports.getAll = async (req, res, next) => {
    try {
	const posts = await Post.find().sort({ createdAt: -1 });
	res.json(posts);
    } catch (err) { next(err); }
};

exports.create = async (req, res, next) => {
    try {
	const post = new Post(req.body);
	await post.save();
	res.status(201).json(post);
    } catch (err) { next(err); }
};

exports.getById = async (req, res, next) => {
    try {
	const post = await Post.findById(req.params.id);
	if (!post) return res.status(404).json({ message: 'Not Found' });
	res.json(post);
    } catch(err) { next(err); }
};
