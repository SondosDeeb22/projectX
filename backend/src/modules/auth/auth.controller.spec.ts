// =========================================================================
//? import 
// =========================================================================
import { Test, TestingModule } from '@nestjs/testing';
import { Response } from 'express';
import { AuthController } from './auth.controller';

import { AuthService } from './auth.service';
import { AuthHelper } from './helpers/authHelper';
// =========================================================================

describe('AuthController', () => {
  let controller: AuthController;

  const mockAuthService = {
    register: jest.fn(),
    login: jest.fn(),
  };

  const mockAuthHelper = {
    createCookie: jest.fn(),
    removeCookie: jest.fn(),
    extractJwtData: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [
        {
          provide: AuthService,
          useValue: mockAuthService,
        },
        {
          provide: AuthHelper,
          useValue: mockAuthHelper,
        },
      ],
    }).compile();

    controller = module.get<AuthController>(AuthController);
  });
  // =========================================================================



  // =================================================================================
  // login
  // =======================================================================
  describe("Login Controller", () => {
    it("should Login the user successfully", async () => {
      const mockUser = {
        id: 1,
        name: "Sara",
        email: "x@gmail.com"
      };

      mockAuthService.login.mockResolvedValue({
        message: "Login successful",
        data: {
          token: "mock-jwt-token",
          data: mockUser
        }
      });

      mockAuthHelper.createCookie.mockReturnValue(Promise.resolve());
      const loginCred = {
        email: "x@gmail.com",
        password: "1"
      }

      const res = {
        cookie: jest.fn().mockReturnThis(),
        clearCookie: jest.fn().mockReturnThis(),
      } as unknown as Response;

      const result = await controller.login(loginCred, res);

      expect(mockAuthHelper.createCookie).toHaveBeenCalledTimes(1);
      expect(result).toEqual({
        message: "Login success",
        data: mockUser
      });
    })

  })
});
