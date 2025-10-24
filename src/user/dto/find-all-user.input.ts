// src/user/dto/find-all-user.dto.ts
import {
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
} from 'class-validator';
import { Type } from 'class-transformer';

export class FindAllInput {
  @IsNumber()
  @IsNotEmpty()
  @Type(() => Number)
  skip?: number;

  @IsNumber()
  @IsNotEmpty()
  @Type(() => Number)
  take?: number;

  @IsString()
  @IsOptional()
  search?: string;
}
