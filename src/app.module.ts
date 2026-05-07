import { Module } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'
import { TypeOrmModule } from '@nestjs/typeorm'
import AppDataSource from '../typeorm.config' // Markaziy configni import qilamiz
import { AuthModule } from './modules/auth/auth.module'
import { UsersModule } from './modules/users/users.module'

@Module({
	imports: [
		ConfigModule.forRoot({ isGlobal: true }),
		TypeOrmModule.forRoot(AppDataSource.options), // Markaziy configdan foydalanamiz
		AuthModule,
		UsersModule,
	],
})
export class AppModule {}
