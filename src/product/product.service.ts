import { Injectable, UseGuards } from '@nestjs/common';

@Injectable()
export class ProductService {
    private readonly products = [
        {id: 1, name: "Mobile", price: 10000},
        {id: 2, name: "Laptop", price: 50000},
        {id: 3, name: "Tablet", price: 30000}
    ]

    getAllProducts(){
        return this.products;
    }

    getProductById (id: number) {
        return this.products.find((product) => product.id === id);
    }
}
