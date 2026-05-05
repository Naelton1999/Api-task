import { Router } from "express";
import { ListUserController } from "../modules/users/listusers/Listusercontroller";

const Listuserrouter = Router();

const  listusercontroller = new ListUserController();

Listuserrouter.get("/", listusercontroller.handle);

export {Listuserrouter};



