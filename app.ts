import dotenv from "dotenv"
dotenv.config()

// import connect_db from "./db";
import connect_mongo from "./db";
// const connection = async() =>{
//     await connect_db.query("select 1")
// }

const connection = async () =>{
        await connect_mongo()
        console.log("mongodb is connected...")
}

connection()