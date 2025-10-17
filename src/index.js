import express from "express";
import { AppDataSource } from "./database/datasource.js";

import routes from "./Routes.js";

const server = express();

server.use(express.json());
server.use("/", routes)
 
AppDataSource.initialize().then(async () => {
    console.log("Banco de Dados conectado!");

    server.listen(3333,() => {
        console.log("Servidor esta funcionando!")
    });
    


});
