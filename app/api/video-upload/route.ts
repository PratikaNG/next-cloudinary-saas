import { NextRequest,NextResponse } from "next/server";
const cloudinary = require('cloudinary').v2;
import { auth } from "@clerk/nextjs/server";

import { PrismaClient } from "@/app/generated/prisma";


const prisma = new PrismaClient()
// eslint-disable-next-line @typescript-eslint/no-explicit-any

// Return "https" URLs by setting secure: true
cloudinary.config({
  cloud_name:process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
  api_secret:process.env.NEXT_CLOUDINARY_API_SECRET,
  api_key:process.env.NEXT_CLOUDINARY_API_KEY
});

interface CloudinaryUploadResult{
    public_id:string;
    bytes:number,
    duration?:number,
    [key: string]:any
}


export async function POST(request:NextRequest){
   

    try {
         if(
        !process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME ||
        !process.env.NEXT_CLOUDINARY_API_SECRET ||
        !process.env.NEXT_CLOUDINARY_API_KEY 
    ){
            return NextResponse.json({error:"Cloudinary credentials not found!"},{status:401})

    }
        const formData = await request.formData();
        const file = formData.get("file") as File || null;
        const title = formData.get("title") as string;
        const description = formData.get("description") as string;
        const originalSize = formData.get("originalSize") as string;
        console.log("File",file)
        if(!file){
            return NextResponse.json({error:"File not found"},{status:401})
        }
        const bytes = await file.arrayBuffer();
        const buffer = Buffer.from(bytes);
        const result = await new Promise<CloudinaryUploadResult>(
            (resolve,reject)=>{
                const uploadStream = cloudinary.uploader.upload_stream({
                    folder:"video-uploads",
                    resource_type:"video",
                    transformation:[
                        {
                            quality:"auto",
                            fetch_format:"mp4"
                        }
                    ]
                },
            (error:any,result:CloudinaryUploadResult)=>{
                if(error) reject(error);
                else resolve(result)
            }
            )
            uploadStream.end(buffer)
            }
        )
        const video = await prisma.video.create({
            data:{
                title,
                description,
                publicId:result.public_id,
                originalSize:originalSize,
                compressedSize:String(result.bytes),
                duration:result.duration || 0
            }
        })
            return NextResponse.json(video,{status:200})


    } catch (error:any) {
            return NextResponse.json({error:"Something went wrong in uploading video!"},{status:500})
        
    }
    finally{
        await prisma.$disconnect()
    }
}