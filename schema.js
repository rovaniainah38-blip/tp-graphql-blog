export const typeDefs = `#graphql
  type User {
    id: ID!
    name: String!
    email: String!
    posts: [Post!]!
  }

  type Post {
    id: ID!
    title: String!
    content: String!
    author: User!
    comments: [Comment!]!
  }

  type Comment {
    id: ID!
    text: String!
    author: User!
    post: Post!
  }

  type AuthPayload {
    token: String!
    user: User!
  }

  input PostInput {
    title: String!
    content: String!
  }

  type Query {
    users: [User!]!
    user(id: ID!): User
    posts(page: Int = 1, limit: Int = 10): [Post!]!
    post(id: ID!): Post
    me: User
  }

  type Mutation {
    login(email: String!, password: String!): AuthPayload!
    createPost(input: PostInput!): Post!
    updatePost(id: ID!, input: PostInput!): Post!
    deletePost(id: ID!): Boolean!
  }
`;