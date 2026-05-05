import {Request, Response} from "express";
import { CreateUserUseCase } from "./Createuserusecase";
import { container } from "tsyringe";

class CreateUserController {
    async handle (request: Request, response: Response){
        const {body} = request;
        const createuserusecase = container.resolve(CreateUserUseCase)
        const user = await createuserusecase.execute(body)
        return response.status(201).json(user)
    }
}

export {CreateUserController};