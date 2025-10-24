import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
} from '@nestjs/common';
import { SubjectsService } from './subjects.service';
import { CreateSubjectDto } from './dto/create-subject.dto';
import { UpdateSubjectDto } from './dto/update-subject.dto';
import { FindAllInputSubjects } from './dto/find-all-subjects.dto';

@Controller('subjects')
export class SubjectsController {
  constructor(private readonly subjectsService: SubjectsService) {}

  @Post()
  createUser(@Body() createSubjectDto: CreateSubjectDto) {
    return this.subjectsService.createSubject(createSubjectDto);
  }

  @Get(':id')
  getUser(@Param('id') id: number) {
    return this.subjectsService.getSubjects(id);
  }

  @Get()
  async listUsers(@Query() findAllSubject: FindAllInputSubjects) {
    return this.subjectsService.findAll(findAllSubject);
  }

  @Patch()
  updateUser(@Body() updateSubject: UpdateSubjectDto) {
    return this.subjectsService.updateSubject(updateSubject);
  }

  @Delete(':id')
  deleteUser(@Param('id') id: number) {
    return this.subjectsService.deletedSubject(id);
  }
}
