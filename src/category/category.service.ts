import { Injectable } from '@nestjs/common';

@Injectable()
export class CategoryService {
    private readonly categories = ["Mobile", "Laptop", "Tablet"]

    getAllCategories(){
        return this.categories;
    }
}
