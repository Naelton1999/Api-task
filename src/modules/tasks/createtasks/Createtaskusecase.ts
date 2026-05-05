import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

interface ICreatetaskusecase{
    name:string
    userId: string
}

class Createtaskusecase{
    async execute({name, userId}: ICreatetaskusecase){
        const existe = await prisma.task.findFirst({
            where: {name}
        })

        if (existe){
            throw new Error('tarefa ja existente')
        }

        const task = await prisma.task.create({
            data:{
                name,
                userId
            }
        })
        return task
    }
}

export {Createtaskusecase}