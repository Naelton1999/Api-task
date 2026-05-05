import { Router } from "express";
import { AuthUserController } from "../modules/users/auth/Authusercontroller";

const AuthRoutes = Router();

const authController = new AuthUserController();

AuthRoutes.post("/", authController.handle);

export { AuthRoutes };