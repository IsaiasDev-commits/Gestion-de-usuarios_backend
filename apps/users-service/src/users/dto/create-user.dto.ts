import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

export class CreateUserDto {
  @IsString()
  @IsNotEmpty()
  name!: string; // 👈 el signo de exclamación indica que TypeScript confía en que se asignará

  @IsEmail()
  @IsNotEmpty()
  email!: string; // 👈 igual aquí
}

