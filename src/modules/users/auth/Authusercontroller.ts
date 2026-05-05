import { Request, Response } from "express";
import { container } from "tsyringe";
import { AuthUserUseCase } from "./Authuserusecase";

class AuthUserController {
  async handle(request: Request, response: Response) {
    const { name, password } = request.body;

    const authUserUseCase = container.resolve(AuthUserUseCase);

    const result = await authUserUseCase.execute({ name, password });

    return response.json(result);
  }
}

export { AuthUserController };