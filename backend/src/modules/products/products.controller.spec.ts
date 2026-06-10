// =====================================================================
//? Import
// =====================================================================
import { Test, TestingModule } from '@nestjs/testing';
import { ProductsController } from './products.controller';
import { ProductsService } from './products.service';


// helper
import { AuthHelper } from '../auth/helpers/authHelper';

// dto
import { AddProductDto } from './dto/addProduct.dto';
import { UpdateProductDto } from './dto/updateProduct.dto'

// =====================================================================
describe('ProductsController', () => {
  let controller: ProductsController;

  const mockProductsService = {
    addProduct: jest.fn(),
    removeProduct: jest.fn(),
    updateProduct: jest.fn(),
    getproduct: jest.fn(),
    getAllProduct: jest.fn(),
  };

  // =====================================================================

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ProductsController],
      providers: [
        {
          provide: ProductsService,
          useValue: mockProductsService,
        },
        { // authHelper is injected so guard on the contrller can be instantiated at startup(this satisfies dependency injection logic for nest.)
          provide: AuthHelper,
          useValue: {},
        },
      ],
    }).compile();

    controller = module.get<ProductsController>(ProductsController);
  });

  // -------------------------------------------------------------------
  afterEach(() => {
    jest.clearAllMocks();
  });
  // =====================================================================

  describe("Add Product Controller", () => {

    it("should create Product successfully", async () => {
      // prepare ----
      const mockProduct: AddProductDto = {
        name: 'SM S24 Ultra',
        releaseDate: new Date("2024-02-03"),
        price: 1200,
        quantity: 0,
      }

      mockProductsService.addProduct.mockResolvedValue({
        data: mockProduct,
        message: "Product added successfully"
      })

      // act ----
      const result = await controller.addProduct(mockProduct);

      // assert ----
      expect(result).toEqual({
        data: mockProduct,
        message: "Product added successfully"
      });
      expect(mockProductsService.addProduct).toHaveBeenCalledWith(mockProduct);
    });
  });

  // ===================================================================================
  //? Remove Prodcut Controller
  // ===============================================================================
  describe("Remove Product Controller", () => {

    it("shoule remove product successfully", async () => {
      // prepare ---
      const mockProductId = 1;
      mockProductsService.removeProduct.mockResolvedValue({
        data: null,
        message: "Product Removed"
      });

      // act --
      const result = await controller.removeProduct(mockProductId);

      // assert --
      expect(result).toEqual({
        data: null,
        message: "Product Removed"
      });
      expect(mockProductsService.removeProduct).toHaveBeenCalledWith(mockProductId);
    })
  })
  // ===================================================================================
  //? Update Prodcut Controller
  // ===============================================================================
  describe("Update Product Controller", () => {
    it("should update product successfully", async () => {
      // prepare ---
      const mockUpdateProduct: UpdateProductDto = {
        id: 1,
        name: 'SM Note 20',
      };
      mockProductsService.updateProduct.mockResolvedValue({
        data: null,
        message: "Product Updated",
      })
      // act --
      const result = await controller.updateProduct(mockUpdateProduct);

      // assert --
      expect(result).toEqual({
        data: null,
        message: "Product Updated",
      });
      expect(mockProductsService.updateProduct).toHaveBeenCalledWith(mockUpdateProduct);
    })
  });

  // ===================================================================================
  //? Get Specific Prodcut Controller
  // ===================================================================================
  describe("Get Specific Product Controller", () => {
    it("should get product successfully", async () => {
      // prepare ---
      const mockProductId = 1;

      mockProductsService.getproduct.mockResolvedValue({
        data: {
          id: 1,
          name: 'SM S24 Ultra',
          releaseDate: "02-03-2024",
          price: 1200,
          quantity: 1,
        },
        message: "Product fetched successfully",
      });

      // act --
      const result = await controller.getProduct(mockProductId);

      // assert --
      expect(result).toEqual({
        data: {
          id: 1,
          name: 'SM S24 Ultra',
          releaseDate: "02-03-2024",
          price: 1200,
          quantity: 1,
        },
        message: "Product fetched successfully",
      });
      expect(mockProductsService.getproduct).toHaveBeenCalledWith(mockProductId);
    })
  });
  // ===================================================================================
  //? Get All Prodcut Controller
  // ===================================================================================
  describe("Get All Product Controller", () => {
    it("should get all products successfully", async () => {
      // prepare ---
      const mockProducts = [
        {
          id: 1,
          name: 'SM S24 Ultra',
          releaseDate: new Date("2024-02-03"),
          price: 1200,
          quantity: 1,
        },
        {
          id: 2,
          name: 'SM Note 20',
          releaseDate: new Date("2024-02-03"),
          price: 1000,
          quantity: 2,
        },
      ];

      mockProductsService.getAllProduct.mockResolvedValue({
        data: mockProducts,
        message: "Products fetched successfully",
      });

      // act --
      const result = await controller.getAll();

      // assert --
      expect(result).toEqual({
        data: mockProducts,
        message: "Products fetched successfully",
      });
      expect(mockProductsService.getAllProduct).toHaveBeenCalled();
    })
  })


});
