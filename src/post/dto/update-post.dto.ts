import { PartialType } from '@nestjs/mapped-types';
import { CreatePostDto } from './create-post.dto.js';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class UpdatePostDto {
  @ApiPropertyOptional({ example: 'MI primer post de nestjs' })
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  title!: string;
  @ApiPropertyOptional({
    example: 'Contenido opcional del post',
    nullable: true,
  })
  @IsOptional()
  @IsString()
  content?: string;

  @ApiPropertyOptional({
    example: true,
    nullable: true,
  })
  @IsOptional()
  @IsBoolean()
  published: boolean;
}
