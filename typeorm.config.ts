import { config } from 'dotenv'
import { DataSource } from 'typeorm'
import { User } from './src/modules/users/entities/user.entity' // Yo'l (path) to'g'riligini tekshiring

config() // .env faylni o'qiydi

const AppDataSource = new DataSource({
	type: 'postgres',
	host: process.env.DB_HOST || 'localhost',
	port: Number(process.env.DB_PORT) || 5432,
	username: process.env.DB_USERNAME || 'shikh',
	password: process.env.DB_PASSWORD || '0324',
	database: process.env.DB_NAME || 'auth',
	entities: [User],
	// migrations: ['./src/database/migrations/*.ts'],
	synchronize: false,
	logging: true,
})

export default AppDataSource
