import { transfer_money } from "./controller";
import { Router } from "express";

const route = Router()

route.post("/transaction",transfer_money)

export default route