import { Request, Response } from "express";
import { User } from "../Model/User";
import { stat } from "node:fs";
import { UserService } from "../Service/UserService";
import { NUMBER } from "sequelize";
import { CreateuserSchema, UpdateuserSchema } from "../Validator/Uservalidator";
 import { ValidateCreateRequest,ValidateUpdateRequest } from "../Utils";
const userservice =new UserService();


export const getallUser=async(req:Request,res:Response)=>{
    
    try{
        const users = await userservice.getallUser();
        if(users.length>0){
            res.status(201).json({status:"Success",users})
        }
        else{
            res.status(404).json({status:"failed",message:"User not found"})
        }
      
    }catch(err){
         res.status(501).json({status:"failed",err})
    }
}
export const createUser = async(req:Request,res:Response)=>{
  try{
   
        ValidateCreateRequest(req.body ,CreateuserSchema )
        const user= userservice.createUser(req.body)
        return res.status(201).json({status:"Success",user})
    }
catch (error: any) {
  res.status(error.status || 500).json({
    message: error.message || "Internal Server Error"
  });

}
}
export const updateUser=async(req:Request,res:Response)=>{
try{
    const id= Number(req.params.id)
    const data=req.body
    
    if(id && data){
           ValidateUpdateRequest(data ,UpdateuserSchema)
           const updated = await userservice.UpdateUser(id,data)
           if(updated){
            return res.status(200).json({status:"Success",updateUser})
           }  
           else{
            return res.status(404).json({status:"failed",message:"User not exist"})
           }
   
        }
        else{
            res.status(501).json({status:"failed",message:"Some details are missing"})
        }
    }
    catch(err){
        res.status(501).json({status:"failed",err})
    }

}
export const deleteUser =async(req:Request,res:Response)=>{
 const id = req.params.id
    try {
        if (id) {
            const deleteduser = await userservice.Deleteuser(Number(id))
            return res.status(200).json({ status: "Success", deleteduser })
        }
        else {
            return res.status(204).json({ status: "failed", message: "id missing" })
        }

    }
    catch (err) {
        res.status(501).json({ status: "failed", error: err })
    } 

}