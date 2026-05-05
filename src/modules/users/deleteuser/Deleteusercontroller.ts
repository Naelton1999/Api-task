import {Request, Response} from "express";
import { Deleteuserusecase } from "./Deleteuserusecase";
import { container } from "tsyringe";


class DeleteUserController{
    async handle(request: Request, response: Response){
        const id= request.params.id as string;
        const deleteuserusecase = container.resolve(Deleteuserusecase);
        const user = await deleteuserusecase.execute({id})
        return response.status(201).json("usuario excluido")

    }
}

export {DeleteUserController};