import express, { request, response } from "express";
import userEntity from "../entities/user.js";
import  {AppDataSource} from "../database/datasource.js";
import { Like } from "typeorm";


const route = express.Router();

const  userRepository = AppDataSource.getRepository(userEntity);


route.post("/", async (request, response) => {

    const {name, email, password, typeUser} = request.body;

    response.status(201).send({"resnponse":`O usuario ${name}  foi criado`});

    if(name.lenght<1)
    {
        return response.status(400).send("O nome,deve conter no minino dois caracteres")
    }

    if(!email) 
        {
        return response.status(400).send("O email nao  ser nulo ou vazio")
    }
     


    const newUser = userRepository.create({name, email, password,typeUser});
     await userRepository.save(newUser);

    return response.status(201).send({"response": 'O usuario $ {name} foi criado com suscesso.'});

    });

    route.get("/", async (request, response) => {
       try {
 const users = await userRepository.find();
 return response.status(200).send({"response":users});
       } catch (err) {
        return response.status(500).send({"response": 'Houve um erro: ${err}'});

       }


});

route.put("/", async (request, response) => {
    const {id, name, password, email, typeUser} = request.body;

    await userRepository.update(id, {name, password, email,typeUser});

    return response.status(200).send({"response": "Dados atualiados com suscesso"});
});

route.delete("/:idUser", async(request,response)=>{
    const {idUser} = request.params;

    //HARD DELETE
    //await userRepository.delete({id: idUser});

    await userRepository.update({id: idUser}, {deleteddAt: () => "CURRENT_TIMESTAMP"});

    return response.status(200).send({"response": "Usuario excluido com suscesso"});

    //SOFT DELETE
})
 

  






    export default route;