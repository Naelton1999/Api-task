import { Router } from "express";
import { DeleteUserController } from "../modules/users/deleteuser/Deleteusercontroller";

const Deleteuserrouter = Router();

const deleteusercontroller = new DeleteUserController();

Deleteuserrouter.delete("/:id", deleteusercontroller.handle);

export {Deleteuserrouter};



