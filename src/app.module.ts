import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { ProductsModule } from './products/products.module.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FixtureService } from './fixture.service.js';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule.forRoot({isGlobal: true}),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'nest',
      password: 'nest',
      database: 'nest',
      autoLoadEntities: true,
      synchronize: true, //DO NOT USE IN PRODUCTION
    }),
    ProductsModule    
  ],
  controllers: [AppController],
  providers: [AppService, FixtureService],
})
export class AppModule {}
