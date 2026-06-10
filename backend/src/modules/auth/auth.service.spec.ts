// ===============================================
//? Importing 
// ===============================================
import { Test, TestingModule } from '@nestjs/testing';

import { ConfigService } from '@nestjs/config';

import { AuthService } from './auth.service';
import { UsersService } from '../users/users.service';

//dto 
import { RegisterDto } from './dto/register.dto';
import { LoginCredDto } from './dto/login-cred.dto';

//enum
import { Roles } from './enums/roles';


//mock bcrypt globally for this file
jest.mock('bcryptjs', () => ({
  hash: jest.fn().mockResolvedValue("hashed-password"),
  compare: jest.fn().mockResolvedValue(true),
}))

// ===============================================

describe('Authentication Services', () => {
  let authService: AuthService;

  const mockUsersService = {
    findByEmail: jest.fn(),
    create: jest.fn(),
  };

  const mockConfigService = {
    get: jest.fn().mockReturnValue('test-secret'),
  };

  // ===============================================
  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        {
          provide: UsersService,
          useValue: mockUsersService,
        },
        {
          provide: ConfigService,
          useValue: mockConfigService,
        },
      ],
    }).compile();

    authService = module.get<AuthService>(AuthService);
  });

  // ===============================================
  // ===============================================

  // ===============================================
  //? Register user
  // ===============================================

  describe("Register User", () => {
    it("Should register User successfully", async () => {

      // prepare ---
      const mockUser: RegisterDto = {
        name: "Sara",
        age: 24,
        email: "sara@gmail.com",
        password: "sara1234",
        role: Roles.admin
      };

      mockUsersService.findByEmail.mockResolvedValue({ data: null });
      mockUsersService.create.mockResolvedValue({ data: mockUser });

      // act -----
      const result = await authService.register(mockUser);

      // assert ----
      expect(result.message).toBe("User created successfully");
      expect(result.data).toEqual(mockUser);
    });
  });

  // ===============================================
  //? login user
  // ===============================================
  describe("Login User", () => {
    it("Should login user successfully", async () => {
      // prepare --- 
      const mockUser = {
        name: "Sara",
        age: 24,
        email: "sara@gmail.com",
        password: "sara1234",
        role: Roles.admin
      };

      const mockCred: LoginCredDto = {
        email: "sara@gmail.com",
        password: "sara1234",
      }


      const mockServiceResult = {
        name: "Sara",
        age: 24,
        email: "sara@gmail.com",
        role: Roles.admin
      };

      mockUsersService.findByEmail.mockResolvedValue({ data: mockUser });


      // act ----

      const result = await authService.login(mockCred);
      // assert ----
      expect(result.message).toEqual("Login successful");
      expect(result.data.data).toEqual(mockUser);


    })
  })

  // ===============================================
});
