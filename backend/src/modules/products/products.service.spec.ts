// =====================================================================
//? Import
// =====================================================================
import { Test, TestingModule } from '@nestjs/testing';
import { ProductsService } from './products.service';

// database
import { Product } from './product.model';
import { getModelToken } from '@nestjs/sequelize'; // pass the Product model token to mocked module to instantiate teh container



import { NotFoundError } from '../../common/errors';


// =====================================================================

describe('Products Services', () => {
  let productService: ProductsService;
  let model: typeof Product;

  // mock the functions used on the model, track their usage with jest.fn(whether they called, how many time, with what arguments)
  const mockProductModel = {
    create: jest.fn(),
    findByPk: jest.fn(),
    findAll: jest.fn(),
    destroy: jest.fn()
  };
  //-------------------------------------------------

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ProductsService,
        {
          provide: getModelToken(Product), // DI token that identifies the Product model inside Nest's dependency injection container
          useValue: mockProductModel, // use the mocked object instead of the real database model
        }

      ],
    }).compile();

    productService = module.get<ProductsService>(ProductsService); // get the initiated Product service instance from container
    model = module.get<typeof Product>(getModelToken(Product)); // get the mocked product model instance from container
  });

  // --------------------------------------------------------
  afterEach(() => {
    jest.clearAllMocks(); // clear mock history before each test
  })
  // =====================================================================
  // =====================================================================



  // =====================================================================
  // ? Get Product unit tests
  // =====================================================================
  describe('Get Specific Product', () => {
    it("should return Product if it exists", async () => {

      // prepare ----
      const mockProduct = {
        id: '1',
        name: 'SM S24 Ultra',
        releaseDate: new Date(),
        price: 1200,
        quantity: 0,
      }

      mockProductModel.findByPk.mockResolvedValue(mockProduct);

      // ----------------------------------------------------------
      // act --- 
      const result = await productService.getproduct(1);

      // --------------------------------------------------
      // assert --- 
      expect(result).toEqual({
        data: mockProduct,
        message: "Product fetched successfully"
      });
      expect(mockProductModel.findByPk).toHaveBeenCalledWith(1);

    });

    // =========================================================================
    it("should throw error if Prodcut doesn't exist", async () => {

      // prepare --- 
      mockProductModel.findByPk.mockResolvedValue(null);

      // act + assert ---
      await expect(productService.getproduct(1)).rejects.toBeInstanceOf(NotFoundError);
      expect(mockProductModel.findByPk).toHaveBeenCalledWith(1);

    });
  });
  // =====================================================================
  // ? Get All Product unit tests
  // =====================================================================

  describe("Get All Prodcuts", () => {

    it("should return array of products", async () => {
      // prepare ---
      const mockProducts = [
        {
          id: '1',
          name: 'SM S24 Ultra',
          releaseDate: new Date(),
          price: 1200,
          quantity: 0,
        },
        {
          id: '2',
          name: 'SM S25 Ultra',
          releaseDate: new Date(),
          price: 1500,
          quantity: 0,
        }
      ]
      mockProductModel.findAll.mockResolvedValue(mockProducts);

      // act --
      const result = await productService.getAllProduct();

      // assert ---
      expect(result).toEqual({
        data: mockProducts,
        message: "Products fetched successfully"
      });
      expect(mockProductModel.findAll).toHaveBeenCalledTimes(1);

    });

    //=====================================================
    it("should return empty array if no products found", async () => {
      // prepare ---
      mockProductModel.findAll.mockResolvedValue([])

      // act ---
      const result = await productService.getAllProduct();

      // assert ---
      expect(result).toEqual({
        data: [],
        message: "No products found"
      });
      expect(mockProductModel.findAll).toHaveBeenCalledTimes(1);

    })
  })
  // =====================================================================
  // ? Add Product unit tests
  // =====================================================================

  describe("Add Product", () => {
    it("should add product successfully", async () => {
      // prepare ---
      const mockProduct = {
        id: '1',
        name: 'SM S24 Ultra',
        releaseDate: new Date(),
        price: 1200,
        quantity: 0,
      };

      mockProductModel.create.mockResolvedValue(mockProduct);

      // act -- 
      const result = await productService.addProduct(mockProduct);

      // assert -- 
      expect(result).toEqual({
        data: mockProduct,
        message: "Product added successfully"
      });
      expect(mockProductModel.create).toHaveBeenCalledWith(mockProduct);
    });

  });
  // =====================================================================
  // ? Remove Product unit tests
  // =====================================================================

  describe("Remove Product", () => {
    it("should remove product successfully", async () => {
      // prepare ---
      const mockProductId = 1;
      const mockUpdateInstance = {
        id: 1,
        destroy: jest.fn().mockResolvedValue(undefined),
      };

      mockProductModel.findByPk.mockResolvedValue(mockUpdateInstance);

      // act -- 
      const result = await productService.removeProduct(mockProductId);

      // assert -- 
      expect(result).toEqual(
        {
          data: null,
          message: "Product removed"
        });
      expect(mockProductModel.findByPk).toHaveBeenCalledWith(mockProductId);
      expect(mockUpdateInstance.destroy).toHaveBeenCalled();
    });

    // ================================================================================
    it("should throw NotFoundError if product does not exist", async () => {
      // prepare ---
      const mockProductId = 999;
      mockProductModel.findByPk.mockResolvedValue(null);

      // act & assert ---
      await expect(productService.removeProduct(mockProductId)).rejects.toBeInstanceOf(NotFoundError);
      expect(mockProductModel.findByPk).toHaveBeenCalledWith(mockProductId);
    });
  });

  // =====================================================================
  // ? Update Product unit tests
  // =====================================================================

  describe("Update Product", () => {
    it("should update product successfully", async () => {
      // prepare ---
      const mockUpdate = {
        id: 1,
        name: 'SM S24 Ultra Updated',
      };
      const mockUpdateInstance = {
        id: '1',
        update: jest.fn().mockResolvedValue(undefined),
      };
      mockProductModel.findByPk.mockResolvedValue(mockUpdateInstance);

      // act --
      const result = await productService.updateProduct(mockUpdate);

      // assert --
      expect(result).toEqual({
        data: null,
        message: "Product updated"
      });
      expect(mockProductModel.findByPk).toHaveBeenCalledWith(mockUpdate.id);
      expect(mockUpdateInstance.update).toHaveBeenCalledWith(mockUpdate);
    });
    // ================================================================================
    it("should throw NotFoundError if product does not exist", async () => {
      // prepare ---
      const mockUpdate = {
        id: 999,
        name: 'Xaomi 15',
      };
      mockProductModel.findByPk.mockResolvedValue(null);

      // act & assert ---
      await expect(productService.updateProduct(mockUpdate)).rejects.toBeInstanceOf(NotFoundError);
      expect(mockProductModel.findByPk).toHaveBeenCalledWith(mockUpdate.id);
    });
  });


});
