import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const prisma = new PrismaClient();

interface IAuthUser {
  name: string;
  password: string;
}

class AuthUserUseCase {
  async execute({ name, password }: IAuthUser) {
    const user = await prisma.users.findFirst({
      where: { name }
    });

    if (!user) {
      throw new Error("Usuário ou senha inválidos");
    }

    const passwordMatch = await bcrypt.compare(password, user.password);

    if (!passwordMatch) {
      throw new Error("Usuário ou senha inválidos");
    }

    const token = jwt.sign(
      { id: user.id },
      process.env.JWT_SECRET as string,
      { expiresIn: "1d" }
    );

    return {
      token,
      user: {
        id: user.id,
        name: user.name
      }
    };
  }
}

export { AuthUserUseCase };