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
import { NotFoundError } from 'src/common/errors';

// interface
import { ServiceResult } from '../../common/interfaces/service-result.interface';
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
    async addProduct(productData: AddProductDto): Promise<ServiceResult<Product>> {


        const product: Product = await this.productModel.create(productData);

        // ---------------------------------------------------
        return {
            message: "Product added successfully",
            data: product,

        }
    }

    // =================================================================================
    //? Remove Product 
    // ===================================================================================

    async removeProduct(productId: ProductId): Promise<ServiceResult<null>> {

        // ensure product exist
        const existingProduct = await this.productModel.findByPk(productId.id);

        if (!existingProduct) {
            throw new NotFoundError('Product not found');
        }


        await existingProduct.destroy();

        // ---------------------------------------------------
        return {
            message: "Product removed",
            data: null,

        }

    }

    // ========================================================================================
    //? Update Product'
    // =============================================================================================
    async updateProduct(updateProductData: UpdateProductDto): Promise<ServiceResult<null>> {

        // ensure product exist
        const existingProduct = await this.productModel.findByPk(updateProductData.id);

        if (!existingProduct) {
            throw new NotFoundError('Product not found');
        }


        await existingProduct.update(updateProductData);

        // --------------------------------------------------------------
        return {
            message: "Product updated",
            data: null,

        }
    }

    // =====================================================================================================
    //? Get Product
    // =====================================================================================================
    async getproduct(productId: string): Promise<ServiceResult<Product>> {

        const product = await this.productModel.findByPk(productId);

        if (!product) {
            throw new NotFoundError('Product not found');
        }
        // --------------------------------------------------------------
        return {
            message: "Product fetched successfully",
            data: product,
        };
    }

    // -------------------------------------------------
    async getAllProduct(): Promise<ServiceResult<Product[] | []>> {
        let customMessage: string;

        const products = await this.productModel.findAll();
        if (products.length === 0) {
            customMessage = "No products found"
        }
        else {
            customMessage = "Products fetched successfully"
        }


        return {
            message: customMessage,
            data: products,

        };
    }

}
