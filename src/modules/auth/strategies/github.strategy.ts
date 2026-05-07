import { Injectable } from '@nestjs/common'
import { ConfigService } from '@nestjs/config' // 1. ConfigService ni import qiling
import { PassportStrategy } from '@nestjs/passport'
import { Strategy } from 'passport-github2'
import { AuthService } from '../auth.service'

@Injectable()
export class GithubStrategy extends PassportStrategy(Strategy, 'github') {
	constructor(
		private authService: AuthService,
		private configService: ConfigService, // 2. Inject qiling
	) {
		super({
			// 3. process.env o'rniga configService.get() ishlating
			clientID: configService.get<string>('GITHUB_CLIENT_ID'),
			clientSecret: configService.get<string>('GITHUB_CLIENT_SECRET'),
			callbackURL: configService.get<string>('GITHUB_CALLBACK_URL'),
			scope: ['user:email'],
		})
	}

	async validate(
		accessToken: string,
		refreshToken: string,
		profile: any,
		done: Function,
	): Promise<any> {
		const { id, username, emails, photos, displayName } = profile

		const user = await this.authService.findOrCreateUser({
			githubId: String(id),
			email: emails?.[0]?.value ?? null,
			name: displayName || username, // Ism bo'lmasa usernameni oladi
			avatar: photos?.[0]?.value ?? null,
		})

		return user // done(null, user) o'rniga shunchaki qaytarish ham yetarli
	}
}
