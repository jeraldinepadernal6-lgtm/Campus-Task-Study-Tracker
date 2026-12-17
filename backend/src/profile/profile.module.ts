import { Module } from '@nestjs/common'; import { JwtModule } from '@nestjs/jwt'; import { ProfileController } from './profile.controller'; import { AuthGuard } from '../common/auth.guard';
@Module({imports:[JwtModule.register({secret:process.env.JWT_SECRET || 'dev-secret-change-me'})],controllers:[ProfileController],providers:[AuthGuard]}) export class ProfileModule{}
