import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';
import jwt from 'jsonwebtoken';
import DataLoader from 'dataloader';
import { typeDefs } from './schema.js';
import { resolvers, SECRET_KEY } from './resolvers.js';
import { users } from './data.js';

const createUserLoader = () =>
  new DataLoader(async (userIds) => {
    return userIds.map((id) => users.find((user) => user.id === id));
  });

const server = new ApolloServer({
  typeDefs,
  resolvers,
});

const { url } = await startStandaloneServer(server, {
  listen: { port: 4000 },
  context: async ({ req }) => {
    const authHeader = req.headers.authorization || '';
    const token = authHeader.replace('Bearer ', '');
    let user = null;

    if (token) {
      try {
        user = jwt.verify(token, SECRET_KEY);
      } catch (err) {}
    }

    return {
      user,
      loaders: {
        userLoader: createUserLoader(),
      },
    };
  },
});

console.log(`Serveur prêt sur ${url}`);