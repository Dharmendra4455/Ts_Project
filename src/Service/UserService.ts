import { Request, Response } from "express"
import { User } from "../Model/User"
import { where } from "sequelize"

export class UserService{
    async getallUser(){
        return await User.findAll({order:[['_id','DESC']]})
    }
    async createUser(data:any){
        return await User.create(data)
    }
    async UpdateUser(id:Number ,data:any){
        return await User.update(data,{where:{_id:id}})
    }
    async Deleteuser(id:Number){
        return await User.destroy({where:{_id:id}})
    }
}