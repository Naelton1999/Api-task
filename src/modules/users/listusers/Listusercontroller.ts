import { ListUser } from "./Listusersusecase";
import { Request, Response } from "express";
import { container } from "tsyringe";

class ListUserController{
    async handle (request: Request, response: Response){
        const listusercontroller = container.resolve(ListUser);
        const user = await listusercontroller.execute();
        return response.status(201).json(user);
    }

}

export {ListUserController};