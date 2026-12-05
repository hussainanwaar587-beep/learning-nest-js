import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { ProductModule } from './product/product.module.js';
import { UserModule } from './user/user.module.js';
import { EmployeeModule } from './employee/employee.module.js';
import { CategoryModule } from './category/category.module.js';

@Module({
  imports: [ProductModule, UserModule, EmployeeModule, CategoryModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
