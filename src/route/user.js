import express from "express";
import { createUser, getAllusers, updateUser } from "../controller/users.controller.js";


const route = express.Router();

route.get("/", getAllusers) 
route.get("/:id, getUserById")
route.post("/", createUser)
route.put("/", updateUser)
route.delete("/:id", deleteUser)

export default route;