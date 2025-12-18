import { ApolloClient,InMemoryCache } from "@apollo/client";
import { HttpLink } from "@apollo/client";
const link= new HttpLink({uri:import.meta.env.VITE_GRAPHQL_URL})
const client=new ApolloClient({
    link,
    cache:new InMemoryCache()

})
export default client;