import { Router } from "express";
import * as US from "./users.service.js"
import { auth } from "../../common/tokens/auth.middleware.js";


const usersRouter = Router()


usersRouter.post("/signUp" , US.signUp )
usersRouter.post("/login" , US.login )
usersRouter.patch("/update" ,auth, US.updateUser )
usersRouter.delete("/delete" ,auth, US.deleteUser )
usersRouter.get("/getuser" ,auth, US.getUser )







export default usersRouter