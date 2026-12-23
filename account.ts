import { Schema, model } from "mongoose";
import mongoose from "mongoose";
import { Document } from "mongoose";

interface IAccount extends Document{
    account_holder :string,
    balance:number
}

const account_schema = new Schema<IAccount>({
    account_holder:{
        type:String,
        required:true
    },
    balance:{
        type:Number,
        required:true
    }
})

const account = mongoose.model<IAccount>("Account",account_schema)
export default account