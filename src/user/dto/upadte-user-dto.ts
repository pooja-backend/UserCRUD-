import { PartialType } from '@nestjs/mapped-types';
import {
  IsNotEmpty,
  IsNumber,
  IsPositive,
  IsArray,
  IsOptional,
  ValidateNested,
  IsString,
} from 'class-validator';
import { Type } from 'class-transformer';
import { CreateUserInput } from './create-user-input.dto';
import { UpdateAddressDto } from 'src/address/dto/update-address.dto';

export class UpdateUserInput extends CreateUserInput {
  @IsNotEmpty()
  @IsNumber()
  @IsPositive()
  user_id: number;

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => UpdateAddressDto)
  address: UpdateAddressDto[];
}
