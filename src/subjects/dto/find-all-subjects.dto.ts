
import {
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
} from 'class-validator';
import { Type } from 'class-transformer';

export class FindAllInputSubjects {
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
