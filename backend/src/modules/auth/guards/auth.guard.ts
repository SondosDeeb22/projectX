// ===========================================================
//?importing
// ===========================================================
import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { Observable } from 'rxjs';

import { Reflector } from '@nestjs/core';

//helper
import { AuthHelper } from '../helpers/authHelper';

//interface
import { LoginJwtInterface } from '../interfaces/jwtInterfaces';
// ===========================================================

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(
    private reflector: Reflector,
    private authHelper: AuthHelper
  ) { }

  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {


    // get the required Roles from the route ----------------------------------------------------------------
    const requiredRoles = this.reflector.getAllAndOverride(
      'roles', [context.getHandler(), context.getClass(),],
    );
    // reflector.getAllAndOverride() retrieves metadata from multiple targets
    //  it checks the route handler (method), then the controller class, (according to where we defined the guard roles in controller file)
    // and returns the first matching metadata value it finds

    // console.log(requiredRoles)
    if (!requiredRoles) {
      return true;
    }

    // from request get the token --------------------------------
    const request = context.switchToHttp().getRequest();
    // console.log(`this is request`, request;

    const token = request.cookies['access-token'];
    console.log(`this is cookie : ${token}`)
    if (!token) {
      return false;
    }

    // get the user role from jwt ------------------------------------------------------
    const payload: LoginJwtInterface = this.authHelper.extractJwtData<LoginJwtInterface>(token);

    const userRole = payload.role;
    console.log(userRole)
    if (!userRole) {
      return false;
    }

    // check if user role is authorized to access the route -----------------------------------
    const result = requiredRoles.some(role => role == userRole);
    // console.log("the reuslt is ", result)

    // ------------------------------------------------------------------------------------
    return result;

  }

}
