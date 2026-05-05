import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

class Listtaskusecase{
    async execute(){
        const task = await prisma.task.findMany();

        if(!task){
            throw new Error('Nenhuma tarefa encontrada')
        }
        return task;
    }
}

export {Listtaskusecase};