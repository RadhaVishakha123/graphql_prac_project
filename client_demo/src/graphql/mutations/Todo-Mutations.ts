import { gql } from '@apollo/client';

export const ADD_TODO = gql`
  mutation AddTodo($title: String!, $description: String,$completed: Boolean) {
    addTodo(title: $title, description: $description,completed: $completed) {
      id
      title
      description
      completed
    }
  }
`;

export const UPDATE_TODO = gql`
  mutation UpdateTodo(
    $id: Int!
    $description: String
    $completed: Boolean
  ) {
    updateTodo(
      id: $id
      description: $description
      completed: $completed
    ) {
      id
      title
      description
      completed
    }
  }
`;

export const DELETE_TODO = gql`
  mutation DeleteTodo($id: Int!) {
    deleteTodo(id: $id)
  }
`;

// updateTodo()=>actual backend mutation resolver,updateTodo must exist on your GraphQL server.