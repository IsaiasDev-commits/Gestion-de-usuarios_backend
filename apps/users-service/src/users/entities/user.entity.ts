import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class User {
  @PrimaryGeneratedColumn('uuid')
  id!: string; // 👈 Con "!" evitamos el error de inicialización

  @Column()
  name!: string;

  @Column()
  email!: string;
}








