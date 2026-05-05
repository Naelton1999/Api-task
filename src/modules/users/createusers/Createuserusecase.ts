import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

 interface ICreateUser {
    name: string,
    password: string
 }

class CreateUserUseCase {
  async execute({ name, password }: ICreateUser) {
    const userexist = await prisma.users.findFirst({
        where:{
            name
        }
    });

    if (userexist){
        throw new Error('ja existe esse usuario')
    }

    const passwordhash = await bcrypt.hash(password, 10);

    const user = await prisma.users.create({
      data: {
        name,
        password: passwordhash
      }
    })

    return user
  }
}

export {CreateUserUseCase}