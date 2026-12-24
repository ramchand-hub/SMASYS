import express from "express"

const app = express()
const port = 4001
const startserver = () => {
app.listen(port,()=>{
    console.log("port connected", port)
})
}

startserver()