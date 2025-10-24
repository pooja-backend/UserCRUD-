import { PartialType } from '@nestjs/mapped-types';
import {
  IsArray,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsPositive,
  ValidateNested,
} from 'class-validator';
import { CreateSubjectDto } from './create-subject.dto';
import { Type } from 'class-transformer';
import { UpdateUserInput } from 'src/user/dto/upadte-user-dto';

export class UpdateSubjectDto extends CreateSubjectDto {
  @IsNotEmpty()
  @IsNumber()
  @IsPositive()
  id: number;
}
