import {Request, Response} from "express";
import { Createtaskusecase } from "./Createtaskusecase";
import { container } from "tsyringe";

class Createtaskcontroller{
    async handle (request: Request, response: Response){
        const {body}= request;
        const createtaskusecase = container.resolve(Createtaskusecase);
        const task = await createtaskusecase.execute(body);
        return response.status(201).json(task)
    }
}

export {Createtaskcontroller}