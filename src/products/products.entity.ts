import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from "typeorm"

@Entity()
export class Product {
  @PrimaryGeneratedColumn()
  id: number
  
  @Column()
  name: string
  
  @Column('numeric', { precision: 10, scale: 2 })
  price: number
  
  @Column({ default: true })
  isActive: boolean
  
  @CreateDateColumn()
  createdAt: Date
}
