import mongoose from 'mongoose';

const postSchema = new mongoose.Schema({
  slug: {
    type: String,
    required: true,
    unique: true,
    trim: true,
  },
  title: {
    type: String,
    required: true,
    trim: true,
  },
  excerpt: {
    type: String,
    required: true,
  },
  content: {
    type: [String],
    required: true,
  },
  category: {
    type: String,
    required: true,
    trim: true,
  },
  readTime: {
    type: Number,
    required: true,
    min: 1,
  },
  image: {
    type: String,
    required: true,
  },
  date: {
    type: Date,
    default: Date.now,
  },
  published: {
    type: Boolean,
    default: true,
  },
}, {
  timestamps: true,
});

// Index for faster queries (removed duplicate slug index)
postSchema.index({ published: 1, date: -1 });

const Post = mongoose.model('Post', postSchema);

export default Post;

