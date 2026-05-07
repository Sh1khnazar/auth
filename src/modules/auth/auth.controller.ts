import { Controller, Get, Req, UseGuards } from '@nestjs/common';
import { GoogleAuthGuard } from './guards/google-auth.guard';
import { GithubAuthGuard } from './guards/github-auth.guard';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Get('google')
  @UseGuards(GoogleAuthGuard)
  googleLogin() {
    // Passport avtomatik Google sahifasiga redirect qiladi
  }

  @Get('google/callback')
  @UseGuards(GoogleAuthGuard)
  googleCallback(@Req() req) {
    return this.authService.generateJwt(req.user);
  }

  @Get('github')
  @UseGuards(GithubAuthGuard)
  githubLogin() {
    // Passport avtomatik GitHub sahifasiga redirect qiladi
  }

  @Get('github/callback')
  @UseGuards(GithubAuthGuard)
  githubCallback(@Req() req) {
    return this.authService.generateJwt(req.user);
  }
}
