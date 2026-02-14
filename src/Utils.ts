import { Schema } from "joi"
export const ValidateCreateRequest = (reqParam:any ,Userschema:Schema)=>{
    const {error,warning} = Userschema.validate(reqParam);
    if(error){
        const message = error?.message.replace(/\"/g, '');
        throw {status : 401 ,message}
    }
} 
export const ValidateUpdateRequest = (reqParam:any ,Userschema:Schema)=>{
    const {error,warning} = Userschema.validate(reqParam);
    if(error){
        const message = error?.message.replace(/\"/g, '');
        throw {status : 401 ,message}
    }
} 

