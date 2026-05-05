import {Request, Response} from "express";
import { container } from "tsyringe";
import { Listtaskusecase } from "./Listtaskusecase";

class Listtaskcontroller{
    async handle(request:Request, response: Response){
        const listtaskusecase = container.resolve(Listtaskusecase);
        const task = await listtaskusecase.execute();
        return response.status(201).json(task);

    }
}

export { Listtaskcontroller};