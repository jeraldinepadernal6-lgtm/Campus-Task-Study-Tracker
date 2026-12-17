import { BadRequestException, Body, Controller, Get, Patch, Post, Req, UploadedFile, UseGuards, UseInterceptors } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer'; import { extname } from 'path';
import { PrismaService } from '../prisma.service'; import { AuthGuard } from '../common/auth.guard';
@Controller('profile') @UseGuards(AuthGuard)
export class ProfileController {
 constructor(private db:PrismaService){}
 @Get() async get(@Req() r:any){const u=await this.db.user.findUnique({where:{id:r.user.sub},select:{id:true,name:true,email:true,profileImage:true,backgroundImage:true,universityLogo:true}});return u}
 @Patch() async update(@Req() r:any,@Body() b:any){return this.db.user.update({where:{id:r.user.sub},data:{name:b.name},select:{id:true,name:true,email:true,profileImage:true,backgroundImage:true,universityLogo:true}})}
 @Post('upload/:kind') @UseInterceptors(FileInterceptor('file',{storage:diskStorage({destination:'uploads',filename:(_req,file,cb)=>cb(null,`${Date.now()}-${Math.round(Math.random()*1e9)}${extname(file.originalname).toLowerCase()}`)}),limits:{fileSize:5*1024*1024},fileFilter:(_req,file,cb)=>{if(!file.mimetype.match(/^image\/(jpeg|png|webp|gif)$/))return cb(new BadRequestException('Only JPG, PNG, WEBP or GIF images are allowed.'),false);cb(null,true)}}))
 async upload(@Req() r:any,@UploadedFile() file:any,@Body() _body:any){if(!file)throw new BadRequestException('Choose an image file.');const kind=r.params.kind;const field=({avatar:'profileImage',background:'backgroundImage',logo:'universityLogo'} as any)[kind];if(!field)throw new BadRequestException('Unknown image type.');const url=`http://localhost:${process.env.PORT||4000}/uploads/${file.filename}`;return this.db.user.update({where:{id:r.user.sub},data:{[field]:url},select:{id:true,name:true,email:true,profileImage:true,backgroundImage:true,universityLogo:true}})}
}
