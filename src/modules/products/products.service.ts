// ============================================================
//? importing
// ============================================================

import { Injectable } from '@nestjs/common';

import { InjectModel } from '@nestjs/sequelize';
import { Product } from './product.model';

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
        @InjectModel(Product)
        private readonly productModel: typeof Product,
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

        const productFullData = {
            id,
            ...productData
        };
        console.log(productFullData);

        return this.productModel.create(productFullData as any);
    }

    // =================================================================================
    //? Remove Product 
    // ===================================================================================

    async removeProduct(productId: ProductId) {

        // ensure product exist
        const existingProduct = await this.productModel.findByPk(productId.id);

        if (!existingProduct) {
            throw new NotFoundError('Product not found');
        }

        // --------------------------------------------------------------

        await existingProduct.destroy();

    }

    // ========================================================================================
    //? Update Product'
    // =============================================================================================
    async updateProduct(updateProductData: UpdateProductDto) {

        // ensure product exist
        const existingProduct = await this.productModel.findByPk(updateProductData.id);

        if (!existingProduct) {
            throw new NotFoundError('Product not found');
        }

        // --------------------------------------------------------------

        return existingProduct.update(updateProductData);
    }

    // =====================================================================================================
    //? Get Product
    // =====================================================================================================
    async getproduct(productId: string) {

        const product = await this.productModel.findByPk(productId);

        if (!product) {
            throw new NotFoundError('Product not found');
        }
        return product;
    }

    // -------------------------------------------------
    async getAllProduct() {
        const products = await this.productModel.findAll();
        return products;
    }

}
