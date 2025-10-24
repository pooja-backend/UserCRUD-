import { Injectable, NestMiddleware } from '@nestjs/common';
import { NextFunction, Request, Response } from 'express';

@Injectable()
export class EmailMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
  

    console.log(req.body);

    // req.email='new@gmail.com'
    // console.log(req);
    // console.log(req);
    // req.body='new123@gmail.com';
    // console.log(req.body);
    req.body.email = 'arti@gmail.com';
    req.body.marks = 100;
    console.log(req.body);
    
    // res.send();
    // res.send(req.body.marks)
    // console.log(res);

 const newDetail={
  email:"newuser@gmail.com",
  marks:98
 }
//  res.send(Headers)





  // res.write(req.body.marks=98);
 
  // console.log(res._write);
  // console.log(res._write);
  
    // console.log(req.body);

    next();
    console.log(newDetail);
    
      return res.status(201).json(newDetail);
  }
}
