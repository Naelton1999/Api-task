import { PrismaClient } from '@prisma/client'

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
    })

    if (userexist){
        throw new Error('ja existe esse usuario')
    }

    const user = await prisma.users.create({
      data: {
        name,
        password
      }
    })

    return user
  }
}

export {CreateUserUseCase}