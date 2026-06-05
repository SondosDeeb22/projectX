// ============================================================
//? importing
// ============================================================

import { Injectable } from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from './entitites/product.entity';

// dto
import { AddProductDto } from './dto/addProduct.dto';
import { ProductId, UpdateProductDto } from './dto/updateProduct.dto'

// error
import { InternalError } from 'src/common/errors/InternalError';
import { NotFoundError } from 'src/common/errors';
// ============================================================
@Injectable()
export class ProductsService {
    constructor(
        @InjectRepository(Product)
        private readonly productRepository: Repository<Product>,
    ) { }



    // ==============================================================
    //? Add Product
    // ==============================================================
    async addProduct(productData: AddProductDto) {

        // create product id 
        const id: string = Math.floor(Math.random() * 10000)
            .toString()
            .padStart(4, '0');
        console.log(id);

        if (!id) {
            throw new InternalError('Failed to generate product ID.');
        }

        // ----------------------------------------------

        const productFullData: Product = {
            id,
            ...productData,
            inventories: []
        };
        console.log(productFullData);

        const newProduct = this.productRepository.create(productFullData);
        return this.productRepository.save(newProduct);
    }

    // =================================================================================
    //? Remove Product 
    // ===================================================================================

    async removeProduct(productId: ProductId) {

        // ensure product exist
        const existingProduct = await this.productRepository.findOneBy({ id: productId.id });

        if (!existingProduct) {
            throw new NotFoundError('Product not found');
        }

        // --------------------------------------------------------------

        const deleteProduct = await this.productRepository.delete({ id: productId.id });

        if (deleteProduct.affected == 0) {
            throw new InternalError('Product was no Removed, Try later.');
        }

    }

    // ========================================================================================
    //? Update Product'
    // =============================================================================================
    async updateProduct(updateProductData: UpdateProductDto) {

        // ensure product exist
        const existingProduct = await this.productRepository.findOneBy({ id: updateProductData.id });

        if (!existingProduct) {
            throw new NotFoundError('Product not found');
        }

        // --------------------------------------------------------------

        const updatedProduct = await this.productRepository.update({ id: updateProductData.id }, updateProductData);

        if (updatedProduct.affected == 0) {
            throw new InternalError('Product was not Updated, Try later.');
        }

        return updatedProduct;
    }

    // =====================================================================================================
    //? Get Product
    // =====================================================================================================
    async getproduct(productId: string) {

        const product = await this.productRepository.findOneBy({ id: productId });

        if (!product) {
            throw new NotFoundError('Product not found');
        }
        return product;
    }

    // -------------------------------------------------
    async getAllProduct() {
        const products = await this.productRepository.find();
        return products;
    }

}
