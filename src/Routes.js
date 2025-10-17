import express from "express";

import userController from "./Controllers/userController.js";


const routes = express();


routes.use("/user" , userController);
routes.use("/editor" , userController);
routes.use("/category" , userController);
routes.use("/author" , userController);

export default routes;