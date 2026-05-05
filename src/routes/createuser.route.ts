import {Router} from 'express';
import { CreateUserController } from '../modules/users/createusers/Createusercontroller';

const Createusersrouter= Router();

const createusercontroller = new CreateUserController();

Createusersrouter.post("/", createusercontroller.handle);

export {Createusersrouter};