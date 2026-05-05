import {Request, Response} from "express";
import { container } from "tsyringe";
import { Updatetaskusecase } from "./Updatetaskusecase";

class UpdateTaskController{
    async handle(request:Request, response: Response){
        const id = request.params.id as string;
        const updatetaskusecase = container.resolve(Updatetaskusecase);
        const task = await updatetaskusecase.execute({id});
        return response.status(201).json(task);

    }
}

export {UpdateTaskController};