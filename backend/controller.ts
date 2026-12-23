import { Request, Response, NextFunction } from "express";

export const transfer_money = async(req:Request, res:Response, next:NextFunction)=> {
        try{
            const {from_acc, to_acc, amount} = req.body
            
        }catch(err){

        }
}