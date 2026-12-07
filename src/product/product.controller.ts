import { AuthGuard } from '../guards/auth/auth.guard.js';
import { ProductService } from './product.service.js';
import { Controller, Get, Param, UseGuards } from '@nestjs/common';

@Controller('product')
export class ProductController {
    constructor(private readonly productService:ProductService){}
    
    @Get()
    @UseGuards(AuthGuard)
    getAllProducts() {
        return this.productService.getAllProducts();
    }

    @Get(':id')
    getProductById(@Param('id') id: string) {
        return this.productService.getProductById(Number(id));
    }

}
