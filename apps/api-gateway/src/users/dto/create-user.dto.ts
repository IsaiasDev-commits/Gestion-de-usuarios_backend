import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class CreateUserDto {
  @ApiProperty({ example: 'Ana Pérez' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  name!: string;   // 👈 el ! resuelve el error

  @ApiProperty({ example: 'ana@example.com' })
  @IsEmail()
  @MaxLength(150)
  email!: string;  // 👈 lo mismo aquí
}

