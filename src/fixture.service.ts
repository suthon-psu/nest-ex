import { Injectable, Logger, OnApplicationBootstrap } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Product } from "./products/products.entity.js";
import { Repository } from "typeorm/browser/repository/Repository.js";
import { ConfigService } from "@nestjs/config";

@Injectable()
export class FixtureService implements OnApplicationBootstrap {

  private readonly logger = new Logger(FixtureService.name);

  constructor(
    private readonly configService: ConfigService,
    @InjectRepository(Product) private productRepository: Repository<Product>
  ) {}

  async onApplicationBootstrap() {
    if(this.configService.get<string>('NODE_ENV') === 'production') {
      return
    }
    await this.seedProducts();
  }

  private async seedProducts() {
    const count = await this.productRepository.count();
    if (count === 0) {
      const products = [
        { name: 'Product 1', price: 10.99, isActive: true },
        { name: 'Product 2', price: 19.99, isActive: true },
        { name: 'Product 3', price: 5.99, isActive: false },
      ];
      await this.productRepository.save(products);
      this.logger.log('Seeded products into the database.');
    }
  }
}