import { DataTypes,Model } from "sequelize";
import { sequelize } from "../Db_Connection";

class User extends Model{}

User.init({
_id:{
    type:DataTypes.INTEGER,
    primaryKey:true,
    autoIncrement:true
},
name:{
    type:DataTypes.STRING,
    allowNull:false
},
age:{
    type:DataTypes.INTEGER,
    allowNull:false,
},
Course:{
    type:DataTypes.STRING,
    allowNull:false
},
College:{
    type:DataTypes.STRING,
    allowNull:true
},
},
{
sequelize,
tableName:"User",
timestamps:true
},)
export {User}