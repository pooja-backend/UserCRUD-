import {
  Body,
  Controller,
  FileTypeValidator,
  MaxFileSizeValidator,
  ParseFilePipe,
  Post,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import type { Express } from 'express';

import { PhotoService } from './photo.service';

@Controller('photos')
export class PhotoController {
  constructor(private readonly photoService: PhotoService) {}

  @Post('/upload')
  @UseInterceptors(FileInterceptor('file'))
  async uploadPhoto(
    @UploadedFile()
    file: Express.Multer.File,
  ) {
    if (!file) {
      return { message: 'No file provided' };
    }
    const fileInfo = await this.photoService.handleUploadFile(file);
    const fileUrl = `http://localhost:5000/uploads/${file.filename}`;
    console.log(fileUrl);

    console.log(file);

    return {
      message: 'Photo Uploaded Successfully',
      file: file.originalname,
      path: file.path,
      destination: file.destination,
      buffer: file.buffer,
      fileUrl,
    };
  }
}
