import { Router } from "express";
import { UpdateTaskController } from "../modules/tasks/updatetask/Updatetaskcontroller";


const Updatetaskrouter = Router();

const updatetaskcontroller = new UpdateTaskController();

Updatetaskrouter.patch("/:id", updatetaskcontroller.handle)

export {Updatetaskrouter};