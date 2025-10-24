import {
  IsArray,
  IsNegative,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
} from 'class-validator';

export class CreateAddressDto {
  @IsString({ message: 'City must be a string' })
  city: string;

  @IsNotEmpty({ message: 'State cannot be empty' })
  @IsString({ message: 'State must be a string' })
  state: string;

  @IsNotEmpty({ message: 'Zipcode cannot be empty' })
  @IsNumber({}, { message: 'Zipcode must be a number' })
  zipcode: number;

  @IsNotEmpty()
  @IsNumber()
  @IsOptional()
  @IsPositive()
  userId: number;
}
