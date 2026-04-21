import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';

@Injectable()
export class RolesGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const requiredRoles = Reflect.getMetadata('roles', context.getHandler()) as string[] | undefined;
    if (!requiredRoles || !requiredRoles.length) return true;
    return requiredRoles.includes(request.user?.role);
  }
}
