import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
@Injectable()
export class AuthGuard implements CanActivate {
 constructor(private jwt:JwtService){}
 async canActivate(ctx:ExecutionContext){
  const req=ctx.switchToHttp().getRequest(); const header=req.headers.authorization||'';
  if(!header.startsWith('Bearer ')) throw new UnauthorizedException('Please log in.');
  try { req.user=await this.jwt.verifyAsync(header.slice(7)); return true; }
  catch { throw new UnauthorizedException('Session expired. Please log in again.'); }
 }
}
