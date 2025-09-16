import { NextRequest,NextResponse } from "next/server";
import { PrismaClient } from "@/app/generated/prisma";
// eslint-disable-next-line @typescript-eslint/no-explicit-any

const prisma = new PrismaClient();

export async function GET(request:NextRequest){
    try {
        const videos = await prisma.video.findMany({
            orderBy:{createdAt:"desc"}
        })
        return NextResponse.json(videos,{status:200})
    } catch (error:any) {
        return NextResponse.json({error:"Something went wrong"},{status:500})
    }finally{
        await prisma.$disconnect()
    }
}