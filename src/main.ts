import { ValidationPipe } from '@nestjs/common'
import { NestFactory } from '@nestjs/core'
// import cookieParser from 'cookie-parser'
import { AppModule } from './app.module'
const cookieParser = require('cookie-parser')

async function bootstrap() {
	const app = await NestFactory.create(AppModule)

	// 1. Cookie-larni o'qish uchun (JWT uchun shart)
	app.use(cookieParser())

	// 2. Ma'lumotlarni validatsiya qilish uchun
	app.useGlobalPipes(
		new ValidationPipe({
			whitelist: true, // DTOda yo'q maydonlarni o'chirib tashlaydi
			forbidNonWhitelisted: true, // DTOda yo'q maydon kelsa xato qaytaradi
			transform: true, // Kelgan ma'lumotni avtomatik kerakli tipga o'tkazadi
		}),
	)

	// 3. Frontend (Frontend Next.js bo'lsa) bilan bog'lanish uchun
	app.enableCors({
		origin: 'http://localhost:3000', // Frontend manzili
		credentials: true, // Cookie o'tishi uchun shart
	})

	await app.listen(3000)
	console.log('🚀 Server running on: http://localhost:3000')
}
bootstrap()
