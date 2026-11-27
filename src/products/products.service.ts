import { Injectable } from '@nestjs/common';
import { Product } from './products.entity.js';
import { Repository } from 'typeorm/browser/repository/Repository.js';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product) private productRepository: Repository<Product>
  ) {}

  findAll() {
    return this.productRepository.find();
  }
}
