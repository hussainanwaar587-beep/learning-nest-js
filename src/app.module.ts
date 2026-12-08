import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { ProductModule } from './product/product.module.js';
import { UserModule } from './user/user.module.js';
import { EmployeeModule } from './employee/employee.module.js';
import { CategoryModule } from './category/category.module.js';
import { StudentModule } from './student/student.module.js';
import { UserRolesController } from './user-roles/user-roles.controller.js';
import { ExceptionController } from './exception/exception.controller.js';
import { LoggerMiddleware } from './middleware/logger/logger.middleware.js';
import { DatabaseModule } from './database/database.module.js';
import { ConfigModule } from '@nestjs/config'
import { EvService } from './ev/ev.service.js';
import { EvModule } from './ev/ev.module.js';
import { MongooseModule } from '@nestjs/mongoose';

@Module({
  imports: [ProductModule, UserModule, EmployeeModule, CategoryModule, StudentModule, DatabaseModule, ConfigModule.forRoot({
    isGlobal: true,
  }), EvModule, MongooseModule.forRoot(process.env.DATABASE_URL!)],
  controllers: [AppController, UserRolesController, ExceptionController],
  providers: [AppService, EvService],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(LoggerMiddleware).forRoutes('*')
  }
}
