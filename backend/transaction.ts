import mongoose from "mongoose";
import Account from "./account"
const transfer = async (from_account:string, to_acc:string, amount:number) => {
    const session = await mongoose.startSession()
    try{
       session.startTransaction();
       const debit = await Account.updateOne({
        _id:from_account,
        balance:{$gte:amount}
       },
       {
        $inc:{balance:-amount}
       },   
       {session}
    
    )
        const credit = await Account.updateOne(
            
            {
                _id:to_acc
            },
            {
            $inc:{balance:amount}
        },
        {session}
    )

    session.commitTransaction()
    return{message:"transaction success..."}

    }catch(err){
        await session.abortTransaction()

    }
}