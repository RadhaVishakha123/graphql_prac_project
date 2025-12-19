import { ApolloServer } from "@apollo/server";
import { typeDefs } from "./todoschema";
import {resolvers} from "./todoresolvers"
export const server=new ApolloServer({typeDefs,resolvers});