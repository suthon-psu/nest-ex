import { Module } from '@nestjs/common';
import { ProductsController } from './products.controller.js';
import { ProductsService } from './products.service.js';
import { Product } from './products.entity.js';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [
    TypeOrmModule.forFeature([Product])
  ],
  exports: [TypeOrmModule],
  controllers: [ProductsController],
  providers: [ProductsService]
})
export class ProductsModule {}
