import "dotenv/config";
// import {Pool} from "pg"
// const connect_db = new Pool({
// port:Number(process?.env.DB_PORT),
// host:process?.env.DB_HOST,
// user:process?.env?.DB_USER,
// password:process?.env?.DB_PASSWORD,
// database:process.env.DB_NAME,
// max:10,
// idleTimeoutMillis:30000,
// connectionTimeoutMillis:20000
// })

// connect_db.on("connect",()=>{
// console.log("postgres sql connected...")
// })

// connect_db.on("error",(err)=>{
//     console.log("unexpected error...", err)
// })
// export default connect_db

import "dotenv/config";
import mongoose from "mongoose";

const connect_mongo = async () => {
    try {
        const mongo_uri = process.env.MONGO_URL;

        if (!mongo_uri) {
            throw new Error("MONGO_URI is missing in .env");
        }

        await mongoose.connect(mongo_uri);

        console.log("MongoDB connected successfully");

    } catch (error) {
        console.error("MongoDB connection failed:", error);
        throw error;
    }
};

export default connect_mongo;