import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

interface IUpdateTask{
    id: string
}

class Updatetaskusecase {
    async execute({id}: IUpdateTask){
        const task = await prisma.task.findUnique({
            where:{
                id
            }
        })
        if(!task){
         throw new Error('Task não encontrada')
        }

        const taskupdate = await prisma.task.update({
            where:{
                id: id
            },
            data:{
                complete: true
            }
        })
        return taskupdate;
    }
}

export {Updatetaskusecase};