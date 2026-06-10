// =====================================================================
//? Integration Tests – Products Module
//
//  Strategy
//  ─────────
//  • Bootstrap a real NestJS application (same pipes/filters as main.ts)
//  • Replace the Sequelize Product model with an in-memory mock so we
//    do NOT need a live database during CI.
//  • Override AuthGuard to always pass, so every request is treated as
//    an authenticated admin user.
//  • Use `supertest` to fire real HTTP requests against each endpoint.
//
//  Endpoints covered
//  ─────────────────
//  POST   /products/add
//  DELETE /products/remove
//  PATCH  /products/update
//  GET    /products/:id
//  GET    /products
// =====================================================================

import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe, CanActivate } from '@nestjs/common';
import request from 'supertest';
import { getModelToken } from '@nestjs/sequelize';

// Module under test
import { ProductsModule } from '../src/modules/products/products.module';

// Guards & Filters (replicated from main.ts bootstrap)
import { AuthGuard } from '../src/modules/auth/guards/auth.guard';
import { HttpExceptionFilter } from '../src/common/filters/http-exception.filter';
import { AllExceptionsFilter } from '../src/common/filters/all-exception.filter';

// Model
import { Product } from '../src/modules/products/product.model';

// =====================================================================
// Helpers
// =====================================================================

/** A minimal Sequelize model instance with the instance-methods we use */
function buildMockInstance(overrides: Record<string, unknown> = {}) {
  return {
    id: 1,
    name: 'Samsung Galaxy S24 Ultra',
    releaseDate: new Date('2024-01-17'),
    price: 1299.99,
    quantity: 50,
    destroy: jest.fn().mockResolvedValue(undefined),
    update: jest.fn().mockResolvedValue(undefined),
    ...overrides,
  };
}

// =====================================================================
// Shared mock for the Sequelize Product repository
// =====================================================================
const mockProductRepository = {
  create: jest.fn(),
  findByPk: jest.fn(),
  findAll: jest.fn(),
};

// =====================================================================
// AuthGuard stub – always grants access (simulates admin user)
// =====================================================================
const mockAuthGuard: CanActivate = { canActivate: () => true };

// =====================================================================
// Test Suite
// =====================================================================
describe('Products – Integration Tests', () => {
  let app: INestApplication;

  // ------------------------------------------------------------------
  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [ProductsModule],
    })
      // ── replace real DB model ──────────────────────────────────────
      .overrideProvider(getModelToken(Product))
      .useValue(mockProductRepository)
      // ── bypass authentication ──────────────────────────────────────
      .overrideGuard(AuthGuard)
      .useValue(mockAuthGuard)
      .compile();

    app = moduleFixture.createNestApplication();

    // Replicate the same global setup as main.ts
    app.useGlobalFilters(new AllExceptionsFilter(), new HttpExceptionFilter());
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        transform: true,
      }),
    );

    await app.init();
  });

  // ------------------------------------------------------------------
  afterAll(async () => {
    await app.close();
  });

  // ------------------------------------------------------------------
  afterEach(() => {
    jest.clearAllMocks();
  });

  // ==================================================================
  // POST /products/add
  // ==================================================================
  describe('POST /products/add', () => {
    const validPayload = {
      name: 'Samsung Galaxy S24 Ultra',
      releaseDate: '2024-01-17',
      price: 1299.99,
      quantity: 50,
    };

    // ----------------------------------------------------------------
    it('should add a product and return 200 with message + data', async () => {
      // Arrange
      const createdProduct = buildMockInstance();
      mockProductRepository.create.mockResolvedValue(createdProduct);

      // Act
      const response = await request(app.getHttpServer())
        .post('/products/add')
        .send(validPayload);

      // Assert
      expect(response.status).toBe(200);
      expect(response.body).toMatchObject({
        message: 'Product added successfully',
        data: expect.objectContaining({
          id: 1,
          name: 'Samsung Galaxy S24 Ultra',
          price: 1299.99,
          quantity: 50,
        }),
      });
      expect(mockProductRepository.create).toHaveBeenCalledTimes(1);
    });

    // ----------------------------------------------------------------
    it('should return 400 when required fields are missing', async () => {
      const response = await request(app.getHttpServer())
        .post('/products/add')
        .send({ name: 'Incomplete Product' }); // missing releaseDate, price, quantity

      expect(response.status).toBe(400);
    });

    // ----------------------------------------------------------------
    it('should return 400 when price is not a number', async () => {
      const response = await request(app.getHttpServer())
        .post('/products/add')
        .send({ ...validPayload, price: 'not-a-number' });

      expect(response.status).toBe(400);
    });

    // ----------------------------------------------------------------
    it('should return 400 when name is empty', async () => {
      const response = await request(app.getHttpServer())
        .post('/products/add')
        .send({ ...validPayload, name: '' });

      expect(response.status).toBe(400);
    });
  });

  // ==================================================================
  // GET /products  (all products – must be before /products/:id)
  // ==================================================================
  describe('GET /products', () => {
    // ----------------------------------------------------------------
    it('should return 200 with a list of products', async () => {
      // Arrange
      const productList = [buildMockInstance(), buildMockInstance({ id: 2, name: 'iPhone 15 Pro' })];
      mockProductRepository.findAll.mockResolvedValue(productList);

      // Act
      const response = await request(app.getHttpServer()).get('/products');

      // Assert
      expect(response.status).toBe(200);
      expect(response.body).toMatchObject({
        message: 'Products fetched successfully',
        data: expect.arrayContaining([
          expect.objectContaining({ name: 'Samsung Galaxy S24 Ultra' }),
          expect.objectContaining({ name: 'iPhone 15 Pro' }),
        ]),
      });
      expect(mockProductRepository.findAll).toHaveBeenCalledTimes(1);
    });

    // ----------------------------------------------------------------
    it('should return 200 with empty array and appropriate message when no products exist', async () => {
      // Arrange
      mockProductRepository.findAll.mockResolvedValue([]);

      // Act
      const response = await request(app.getHttpServer()).get('/products');

      // Assert
      expect(response.status).toBe(200);
      expect(response.body).toMatchObject({
        message: 'No products found',
        data: [],
      });
    });
  });

  // ==================================================================
  // GET /products/:id
  // ==================================================================
  describe('GET /products/:id', () => {
    // ----------------------------------------------------------------
    it('should return 200 with the product when it exists', async () => {
      // Arrange
      const mockProduct = buildMockInstance();
      mockProductRepository.findByPk.mockResolvedValue(mockProduct);

      // Act
      const response = await request(app.getHttpServer()).get('/products/1');

      // Assert
      expect(response.status).toBe(200);
      expect(response.body).toMatchObject({
        message: 'Product fetched successfully',
        data: expect.objectContaining({
          id: 1,
          name: 'Samsung Galaxy S24 Ultra',
          price: 1299.99,
        }),
      });
      expect(mockProductRepository.findByPk).toHaveBeenCalledTimes(1);
    });

    // ----------------------------------------------------------------
    it('should return 404 when the product does not exist', async () => {
      // Arrange
      mockProductRepository.findByPk.mockResolvedValue(null);

      // Act
      const response = await request(app.getHttpServer()).get('/products/999');

      // Assert
      expect(response.status).toBe(404);
    });
  });

  // ==================================================================
  // PATCH /products/update
  // ==================================================================
  describe('PATCH /products/update', () => {
    // ----------------------------------------------------------------
    it('should update a product and return 200', async () => {
      // Arrange
      const mockInstance = buildMockInstance();
      mockProductRepository.findByPk.mockResolvedValue(mockInstance);

      const updatePayload = { id: 1, name: 'Samsung Galaxy S25 Ultra', price: 1399.99 };

      // Act
      const response = await request(app.getHttpServer())
        .patch('/products/update')
        .send(updatePayload);

      // Assert
      expect(response.status).toBe(200);
      expect(response.body).toMatchObject({
        message: 'Product updated',
        data: null,
      });
      expect(mockProductRepository.findByPk).toHaveBeenCalledWith(1);
      expect(mockInstance.update).toHaveBeenCalledTimes(1);
    });

    // ----------------------------------------------------------------
    it('should return 404 when trying to update a non-existing product', async () => {
      // Arrange
      mockProductRepository.findByPk.mockResolvedValue(null);

      // Act
      const response = await request(app.getHttpServer())
        .patch('/products/update')
        .send({ id: 999, name: 'Ghost Product' });

      // Assert
      expect(response.status).toBe(404);
    });

    // ----------------------------------------------------------------
    it('should return 400 when id is missing from update payload', async () => {
      const response = await request(app.getHttpServer())
        .patch('/products/update')
        .send({ name: 'No ID Product' }); // id is required by UpdateProductDto

      expect(response.status).toBe(400);
    });
  });

  // ==================================================================
  // DELETE /products/remove
  // ==================================================================
  describe('DELETE /products/remove', () => {
    // ----------------------------------------------------------------
    it('should remove an existing product and return 200', async () => {
      // Arrange
      const mockInstance = buildMockInstance();
      mockProductRepository.findByPk.mockResolvedValue(mockInstance);

      // Act
      const response = await request(app.getHttpServer())
        .delete('/products/remove')
        .send(1); // controller receives @Body() productId: number

      // Assert
      expect(response.status).toBe(200);
      expect(response.body).toMatchObject({
        message: 'Product removed',
        data: null,
      });
      expect(mockInstance.destroy).toHaveBeenCalledTimes(1);
    });

    // ----------------------------------------------------------------
    it('should return 404 when trying to delete a non-existing product', async () => {
      // Arrange
      mockProductRepository.findByPk.mockResolvedValue(null);

      // Act
      const response = await request(app.getHttpServer())
        .delete('/products/remove')
        .send(999);

      // Assert
      expect(response.status).toBe(404);
    });
  });
});
