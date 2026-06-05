// ==================================================================================
//? Import
// ==================================================================================
import { Controller, Post, Delete, Get, Patch, Body, Param, Req, Res, HttpCode, UseGuards } from '@nestjs/common';

import * as express from 'express';

import { ProductsService } from './products.service';

import { ApiTags, ApiInternalServerErrorResponse, ApiOkResponse, ApiNotFoundResponse } from '@nestjs/swagger';

// dto 
import { AddProductDto } from './dto/addProduct.dto';
import { ProductId } from './dto/updateProduct.dto';
import { UpdateProductDto } from './dto/updateProduct.dto';

// guard
import { AuthGuard } from '../auth/guards/auth.guard';
import { SetMetadata } from '@nestjs/common';
import { Roles } from '../auth/enums/roles';
// ==================================================================================
@UseGuards(AuthGuard)
@SetMetadata('roles', [Roles.admin,])

@ApiTags('product')
@Controller('products')
export class ProductsController {
  constructor(
    private readonly productsService: ProductsService
  ) { }
  // ======================================================


  // =======================================================
  //?Add product
  // ======================================================

  @Post('add')

  @HttpCode(200)
  @ApiOkResponse({ description: 'product was added successfully' })

  //error
  @ApiInternalServerErrorResponse({
    description: 'Internal Server error , Failed to generate product ID',
  })

  async addProduct(
    @Body() productData: AddProductDto,
    @Req() req: express.Request,
    @Res({ passthrough: true }) res: express.Response
  ) {

    return await this.productsService.addProduct(productData)

  }

  //=====================================================================================
  //? Remove product
  // ===================================================================================

  @Delete('remove')

  @ApiOkResponse({ description: 'product was removed successfully' })

  //error
  @ApiInternalServerErrorResponse({ description: 'Internal Server Error, Product was no Removed, Try later.' })
  async removeProduct(
    @Body() productId: ProductId
  ) {
    return await this.productsService.removeProduct(productId);

  }


  //=====================================================================================
  //? Update product
  // ===================================================================================

  @Patch('update')

  @ApiOkResponse({ description: 'product was updated successfully' })

  //error
  @ApiInternalServerErrorResponse({ description: 'Internal Server Error, Product was not Updated, Try later.' })
  async updateProduct(
    @Body() updateProductData: UpdateProductDto
  ) {
    return await this.productsService.updateProduct(updateProductData);

  }

  //=====================================================================================
  //? Get specific/all product
  // ===================================================================================

  // GET specific prodcut
  @Get(':id')

  @ApiOkResponse({ description: 'product found' })

  //error
  @ApiNotFoundResponse({ description: 'Internal Server Error, Product is not found' })
  async getProduct(
    @Param('id') id: string,
  ) {
    return await this.productsService.getproduct(id);
  }


  // GET all products

  @Get()

  @ApiOkResponse({ description: 'products fetched' })
  async getAll() {
    return await this.productsService.getAllProduct();
  }


}


