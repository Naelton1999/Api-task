import {Router} from 'express';
import { Createtaskcontroller } from '../modules/tasks/createtasks/Createtaskcontroller';

const Createtaskrouter= Router();

const createtaskcontroller = new Createtaskcontroller();

Createtaskrouter.post("/", createtaskcontroller.handle);

export {Createtaskrouter};