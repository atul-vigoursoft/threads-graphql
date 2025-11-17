import express from 'express';
import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from '@as-integrations/express5';

async function init() {


    const app = express();
    const PORT = Number(process.env.PORT) || 8000;
    app.use(express.json());
    const gqlServer = new ApolloServer(
        {
            typeDefs: `
                type Query{
                    hello: String
                    say(name: String): String
                }
            `,
            resolvers: {
                Query: {
                    hello: () => `Hey There, I am Atul this side`,
                    say: (_, {name}:{ name: string }) => `Hello ${name}`
                }
            },
        }
    )

    await gqlServer.start()
    app.get('/', (req, res) => {
        res.json({ message: "Server is Up" });
    })

    app.use('/graphql', expressMiddleware(gqlServer));

    app.listen(PORT, () => console.log("Server Started at Port : ", PORT));
}

init();