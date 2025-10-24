// src/user/dto/find-all-user.dto.ts
import {
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
} from 'class-validator';
import { Type } from 'class-transformer';

export class FindAllInputAddress {
  @IsNumber()
  @IsNotEmpty()
  @Type(() => Number)
  skip?: number;

  @IsNumber()
  @IsPositive()
  @IsNotEmpty()
  @Type(() => Number)
  take?: number;

  @IsString()
  @IsOptional()
  search?: string;
}
