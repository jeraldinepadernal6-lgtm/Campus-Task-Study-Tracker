import { BadRequestException, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { randomBytes } from 'crypto';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../prisma.service';
@Injectable()
export class AuthService {
  constructor(private db:PrismaService, private jwt:JwtService) {}
  private safe(u:any) { const {passwordHash,...rest}=u; return rest; }
  async register(data:any) {
    if (!data.name || !data.email || !data.password || data.password.length < 8) throw new BadRequestException('Name, email and a password of at least 8 characters are required.');
    const email=String(data.email).toLowerCase().trim();
    if (await this.db.user.findUnique({where:{email}})) throw new BadRequestException('An account with this email already exists.');
    const user=await this.db.user.create({data:{name:data.name.trim(),email,passwordHash:await bcrypt.hash(data.password,12)}});
    return {user:this.safe(user),token:this.jwt.sign({sub:user.id,email:user.email})};
  }
  async login(data:any) {
    const user=await this.db.user.findUnique({where:{email:String(data.email||'').toLowerCase().trim()}});
    if (!user || !(await bcrypt.compare(data.password||'',user.passwordHash))) throw new UnauthorizedException('Incorrect email or password.');
    return {user:this.safe(user),token:this.jwt.sign({sub:user.id,email:user.email})};
  }
  async forgot(email:string) {
    const user=await this.db.user.findUnique({where:{email:String(email||'').toLowerCase().trim()}});
    // Keep the response generic to avoid exposing whether an email is registered.
    if (!user) return {message:'If that email is registered, a reset link will be sent.'};
    const token=randomBytes(24).toString('hex');
    await this.db.passwordReset.create({data:{token,userId:user.id,expiresAt:new Date(Date.now()+30*60*1000)}});
    // Development only: wire this token to an email service before production.
    return {message:'Development reset token created. Configure email delivery before production.',developmentToken:token};
  }
  async reset(data:any) {
    const record=await this.db.passwordReset.findUnique({where:{token:data.token}});
    if (!record || record.used || record.expiresAt < new Date()) throw new BadRequestException('Reset token is invalid or expired.');
    if (!data.password || data.password.length < 8) throw new BadRequestException('Password must contain at least 8 characters.');
    await this.db.$transaction([this.db.user.update({where:{id:record.userId},data:{passwordHash:await bcrypt.hash(data.password,12)}}),this.db.passwordReset.update({where:{id:record.id},data:{used:true}})]);
    return {message:'Password updated. You can now log in.'};
  }
}
