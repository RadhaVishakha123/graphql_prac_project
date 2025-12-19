
// import express from 'express';
// import cors from 'cors';
// import { server } from './server';
// //import { startStandaloneServer } from '@apollo/server/standalone';
// import { expressMiddleware } from '@apollo/server/express4';
// const host = process.env.HOST ?? 'localhost';
// const port = process.env.PORT ? Number(process.env.PORT) : 4000;

// async function startServer() {
//   const app = express();

//   // 🔥 Start Apollo server
//   await server.start();

//   // 🔹 Express middleware
//   app.use(
//     '/graphql',
//     cors({
//       origin: 'http://localhost:5173',
//       credentials: true,
//     }),
//     express.json(),
//     expressMiddleware(server)
//   );

//   // 🔹 Attach Apollo to Express
//   app.use(
//     '/graphql',
//     expressMiddleware(server)
//   );

//   // 🔹 Start Express server
//   app.listen(port, "0.0.0.0", () => {
//     console.log(`🚀 GraphQL ready at http://${host}:${port}/graphql`);
//   });
// }

// startServer();
import express from 'express';
import cors from 'cors';
import { server } from './server';
import { expressMiddleware } from '@apollo/server/express4';

async function startServer() {
  const app = express();

  await server.start();

  app.use(
    '/graphql',
    cors({
      origin: 'http://localhost:4200',
      credentials: true,
    }),
    express.json(),
    expressMiddleware(server)
  );

  const PORT = Number(process.env.PORT) || 4000;

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`GraphQL ready at http://localhost:${PORT}/graphql`);
  });
}

startServer();
