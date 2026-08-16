const typeDefs = `#graphql
  type Post {
    content: String
    id: ID!
    published: Boolean!
    title: String!
  }
    type Query {
     feed: [Post]!
     post(id: ID): Post
}
     tyope Mutation {
     createDraft(title: String!, content: String): Post!
     publish(id: ID!): Post
}
`;