import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsEmail,
  IsNotEmpty,
  IsString,
  MinLength,
  IsOptional,
  IsEnum,
} from 'class-validator';
import { Role } from '../../generated/prisma/enums.js';
export class CreateUserDto {
  @ApiProperty({ example: 'examplefunval@gmail.com' })
  @IsEmail()
  email!: string;

  @ApiProperty({ example: 'Kevin' })
  @IsString()
  @IsNotEmpty()
  name!: string;

  @ApiProperty({ example: 'secreto123', minLength: 6 })
  @IsString()
  @MinLength(6)
  password!: string;

  @ApiPropertyOptional({ enum: Role, example: Role.USER })
  @IsOptional()
  @IsEnum(Role)
  role?: Role;
}
