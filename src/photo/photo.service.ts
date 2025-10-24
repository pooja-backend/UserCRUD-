import { Injectable } from "@nestjs/common";
import { Repository } from "typeorm";
import { Express } from "express";
import { buffer } from "stream/consumers";
@Injectable()
export class PhotoService{
    constructor(){}

 async handleUploadFile(file:Express.Multer.File){
    return {
        fileName:file.originalname,
        path:file.path,
        
    }
}

}
