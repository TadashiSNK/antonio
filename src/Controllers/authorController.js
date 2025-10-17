import express, { request, response } from "express";
import userEntity from "../entities/author.js";
import  {AppDataSource} from "../database/datasource.js";
import { Like } from "typeorm";


const route = express.Router();

const  AuthorRepository = AppDataSource.getRepository(AuthorEntity);


route.post("/", async (request, response) => {

    const {name, birthdate, nationality} = request.body;

    response.status(201).send({"response":`O author ${name}  foi adicionado`});

    if(name.lenght<1)
    {
        return response.status(400).send("O nome,deve conter no minino dois caracteres")
    }

    const newAuthor = AuthorRepository.create({name, birthdate, nationality});
     await AuthorRepository.save(newAuthor);

    return response.status(201).send({"response": 'O author $ {name} foi adicionado com suscesso.'});

    });

    route.get("/", async (request, response) => {
       try {
 const author = await AuthorRepository.find();
 return response.status(200).send({"response":users});
       } catch (err) {
        return response.status(500).send({"response": 'Houve um erro: ${err}'});

       }


});

route.put("/", async (request, response) => {
    const { name , birthdate, nationality} = request.body;


    return response.status(200).send({"response": "Dados atualiados com suscesso"});
});

route.delete("/:idAuthor", async(request,response)=>{
    const {idAuthor} = request.params;

    //HARD DELETE
    //await userRepository.delete({id: idUser});

    await AuthorRepository.update({id: idAuthor}, {deleteddAt: () => "CURRENT_TIMESTAMP"});

    return response.status(200).send({"response": "Author excluido com suscesso"});

    //SOFT DELETE
})
 

  






    export default route;