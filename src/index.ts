import express from "express"
import { ApolloServer } from '@apollo/server';
import { expressMiddleware } from '@as-integrations/express5';
// import cors from 'cors';

async function init() {
    const PORT = Number(process.env.PORT) || 8000
    const app = express()

    app.use(express.json())


    /**
     * @name gql Server
     * @description Creating the server
     */
    const gqlServer = new ApolloServer({
        typeDefs: `
        type Query {
        hello:String
        say(name:String): String
        }
        `,
        resolvers: {

            Query:{
                hello:()=>`Hey there`,
                say:(_,{name}:{name:string})=>`hello ${name}`
            }
        }
    })

    /**
     * @name Start the Setver
     */
    await gqlServer.start()

    app.use("/graphql",expressMiddleware(gqlServer))


    app.listen(PORT, () => {
        console.log(`Server Running ${PORT}`)
    })
}

init()