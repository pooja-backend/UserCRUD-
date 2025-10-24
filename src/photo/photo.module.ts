import { Module, NotFoundException } from "@nestjs/common";
import { MulterModule } from "@nestjs/platform-express";
import {diskStorage} from "multer"
import { PhotoController } from "./photo.controller";
import { PhotoService } from "./photo.service";
const imageFileFilter = (req, file, callback) => {
  if (!file.originalname.match(/\.(jpg|jpeg|png|gif)$/)) {
  
    return callback(new NotFoundException('Only image files are allowed!  only this format is allowed (jpg|jpeg|png|gif)'), false);
  }

  callback(null, true);
};


@Module({
    imports:[

        MulterModule.register({
            storage:diskStorage({
                destination:'./uploads',
                filename:(req,file,cb)=>{
                    const fileName=`${file.originalname}`;
                    cb(null,fileName);
                }

            }),
            fileFilter:imageFileFilter,
        })
    ],
    controllers:[PhotoController],
    providers:[PhotoService]
})
export class PhotoModule{}