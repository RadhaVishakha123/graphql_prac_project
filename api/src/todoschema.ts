import { gql } from "@apollo/client";
export const typeDefs = gql`
type Todo{
id: Int!
title: String!
description: String
completed: Boolean
}
type Query{
todos:[Todo!]!}
type Mutation{
addTodo(
      title: String!
      description: String
      completed: Boolean
    ): Todo!

    updateTodo(
      id: Int!
      description: String
      completed: Boolean
    ): Todo!

    deleteTodo(id: Int!): Boolean!

}
`;