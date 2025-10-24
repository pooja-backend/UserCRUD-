import { Type } from 'class-transformer';
import {
  IsArray,
  IsNotEmpty,
  IsObject,
  IsOptional,
  IsString,
  ValidateNested,
} from 'class-validator';
import { isLetterOnly } from 'src/customDecortor.validator';

import { CreateUserInput } from 'src/user/dto/create-user-input.dto';

export class CreateSubjectDto {
  @IsNotEmpty({ message: 'Subject name cannot be empty' })
  @isLetterOnly()
  subject_name: string;
}
