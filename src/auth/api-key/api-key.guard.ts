import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { Request } from 'express';

@Injectable()
export class ApiKeyGuard implements CanActivate {
  private readonly validApiKey = process.env.SECRET_KEY;
  canActivate(
    context: ExecutionContext,
  ): boolean {
    const request: Request = context.switchToHttp().getRequest();
    const authorizationKey = request.headers['authorization'];
    if (authorizationKey !== this.validApiKey) {
      throw new UnauthorizedException('Invalid Authorization Key');
    }
    return true;
  }
}
