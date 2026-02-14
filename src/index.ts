import  express, { Router, urlencoded }  from "express";
import { Db_Connect, sequelize } from "./Db_Connection";
import userRoutes from "./Route/userRoute";
const app =express()
app.use(express.json())
app.use(express.urlencoded({ extended: true }));

Db_Connect()    //Db Connection

// Routes
app.use('/api',userRoutes)

// DB Sync and Server Start
sequelize.sync({ alter: true })    // instance used to sync 
  .then(() => {
    console.log('✅ PostgreSQL connected & models synced');
    app.listen(3000,()=>{
        console.log("Runing on port 3000")
    })
})
.catch((err)=>{
    console.log("Error",err)
})
