import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

class ListUser {
    async execute(){
        const user = await prisma.users.findMany();

        if (!user){
        throw new Error('nenhum usuario cadastrado')
    }

        return user
    }
}

export {ListUser};
