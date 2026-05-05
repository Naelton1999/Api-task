import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

interface IDeleteUser{
    id: string
}

class Deleteuserusecase{
    async execute({id}:IDeleteUser){
        const user = await prisma.users.findFirst({
            where:{
                id
            }
        })

        if(!user){
            throw new Error("usuario não encontrado")
        }

        const userdelete = await prisma.users.delete({
            where:{
                id:id
            }
        });

        return userdelete;

    }
}

export {Deleteuserusecase};
