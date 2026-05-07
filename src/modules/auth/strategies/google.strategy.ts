import { Injectable } from '@nestjs/common'
import { ConfigService } from '@nestjs/config' // 1. ConfigService ni import qiling
import { PassportStrategy } from '@nestjs/passport'
import { Strategy, VerifyCallback } from 'passport-google-oauth20'
import { AuthService } from '../auth.service'

@Injectable()
export class GoogleStrategy extends PassportStrategy(Strategy, 'google') {
	constructor(
		private authService: AuthService,
		private configService: ConfigService, // 2. SHU YERDA inject qilinishi shart!
	) {
		super({
			clientID: configService.get<string>('GOOGLE_CLIENT_ID'),
			clientSecret: configService.get<string>('GOOGLE_CLIENT_SECRET'),
			callbackURL: configService.get<string>('GOOGLE_CALLBACK_URL'),
			scope: ['email', 'profile'],
		})
	}

	async validate(
		accessToken: string,
		refreshToken: string,
		profile: any,
		done: VerifyCallback,
	): Promise<any> {
		const { name, emails, photos, id } = profile

		// Google-dan kelgan ma'lumotlarni bazaga saqlash yoki topish
		const user = await this.authService.findOrCreateUser({
			googleId: id,
			email: emails[0].value,
			name: `${name.givenName} ${name.familyName}`,
			avatar: photos[0].value,
		})

		return done(null, user)
	}
}
