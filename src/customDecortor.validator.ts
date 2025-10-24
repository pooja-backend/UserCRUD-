import { registerDecorator, ValidationArguments, ValidationOptions } from "class-validator";

const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
export function isEmailOnly(validateOptions?:ValidationOptions){
  return function (object:Object,propertyName:string){
    registerDecorator({
      name:'IsEmailOnly',
      target:object.constructor,
      propertyName,
      options:validateOptions,
      validator:{
        validate(value:any,args:ValidationArguments) {
          if(typeof value!=='string') return false;
          return emailRegex.test(value)
        },
      defaultMessage(args:ValidationArguments){
        return 'Email must in email format!!'
      }
    }
    })
  }
}

export function isLetterOnly(validationOption?:ValidationOptions){
    return function (object:Object,propertyName:string){
        registerDecorator({
            name:'IsLetterOnly',
            target:object.constructor,
            propertyName,
            options:validationOption,
            validator:{
                validate(value:any,args:ValidationArguments) {
                    if(typeof value!=='string') return false;
                    return /^[A-Za-z]+$/.test(value);
                    
                },
            defaultMessage(args:ValidationArguments){
                return 'Must only contain letters [a-zA-Z]'
            }
            }
        })
    }
}
