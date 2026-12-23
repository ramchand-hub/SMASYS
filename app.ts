import dotenv from "dotenv"
dotenv.config()

// import connect_db from "./db";
import connect_mongo from "./db";
// import express, { request, response } from "express"
import { Request, Response, NextFunction } from "express";
import express from "express"
import routes from "./route"
// const connection = async() =>{
//     await connect_db.query("select 1")
// }
const app = express()
app.use((err:any, req:Request, res:Response, next:NextFunction)=>{
res.status(500).json({
        success:false,
        
        message:err?.message
})
})
app.use("/",routes)
const connection = async () =>{
        await connect_mongo()
        console.log("mongodb is connected...")
}

connection()