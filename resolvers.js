import jwt from 'jsonwebtoken';
import { GraphQLError } from 'graphql';
import { users, posts, comments } from './data.js';

export const SECRET_KEY = 'cle_secrete_super_securisee';

export const resolvers = {
  Query: {
    users: () => users,
    user: (_, { id }) => users.find((u) => u.id === id),
    posts: (_, { page = 1, limit = 10 }) => {
      const startIndex = (page - 1) * limit;
      return posts.slice(startIndex, startIndex + limit);
    },
    post: (_, { id }) => posts.find((p) => p.id === id),
    me: (_, __, context) => {
      if (!context.user) {
        throw new GraphQLError('Non authentifié', {
          extensions: { code: 'UNAUTHENTICATED' },
        });
      }
      return users.find((u) => u.id === context.user.id);
    },
  },

  Mutation: {
    login: (_, { email, password }) => {
      const user = users.find((u) => u.email === email && u.password === password);
      if (!user) {
        throw new GraphQLError('Email ou mot de passe incorrect', {
          extensions: { code: 'UNAUTHENTICATED' },
        });
      }
      const token = jwt.sign({ id: user.id, email: user.email }, SECRET_KEY, { expiresIn: '1d' });
      return { token, user };
    },

    createPost: (_, { input }, context) => {
      if (!context.user) {
        throw new GraphQLError('Authentification requise', {
          extensions: { code: 'UNAUTHENTICATED' },
        });
      }
      const newPost = {
        id: String(posts.length + 1),
        title: input.title,
        content: input.content,
        authorId: context.user.id,
      };
      posts.push(newPost);
      return newPost;
    },

    updatePost: (_, { id, input }, context) => {
      if (!context.user) {
        throw new GraphQLError('Authentification requise', {
          extensions: { code: 'UNAUTHENTICATED' },
        });
      }
      const post = posts.find((p) => p.id === id);
      if (!post) {
        throw new GraphQLError('Article introuvable', {
          extensions: { code: 'NOT_FOUND' },
        });
      }
      if (post.authorId !== context.user.id) {
        throw new GraphQLError('Accès refusé', {
          extensions: { code: 'FORBIDDEN' },
        });
      }
      post.title = input.title;
      post.content = input.content;
      return post;
    },

    deletePost: (_, { id }, context) => {
      if (!context.user) {
        throw new GraphQLError('Authentification requise', {
          extensions: { code: 'UNAUTHENTICATED' },
        });
      }
      const index = posts.findIndex((p) => p.id === id);
      if (index === -1) return false;
      if (posts[index].authorId !== context.user.id) {
        throw new GraphQLError('Accès refusé', {
          extensions: { code: 'FORBIDDEN' },
        });
      }
      posts.splice(index, 1);
      return true;
    },
  },

  Post: {
    author: (parent, _, context) => context.loaders.userLoader.load(parent.authorId),
    comments: (parent) => comments.filter((c) => c.postId === parent.id),
  },

  User: {
    posts: (parent) => posts.filter((p) => p.authorId === parent.id),
  },

  Comment: {
    author: (parent, _, context) => context.loaders.userLoader.load(parent.authorId),
    post: (parent) => posts.find((p) => p.id === parent.postId),
  },
};