import { ProductService } from './product.service.js';
import { Body, Controller, Get, Param } from '@nestjs/common';

@Controller('product')
export class ProductController {
    constructor(private readonly productService:ProductService){}
    
    @Get()
    getAllProducts() {
        return this.productService.getAllProducts();
    }

    @Get(':id')
    getProductById(@Param('id') id: string) {
        return this.productService.getProductById(Number(id));
    }

}
