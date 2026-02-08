import express from "express"
import checkConnectionDB from "./DB/connectionDB.js"
import usersRouter from "./modules/users/users.controller.js"
import notesRouter from "./modules/notes/notes.controller.js"
const app = express()
const port = 3000


const bootstrap = ()=>{
    
    app.use(express.json())
    checkConnectionDB()


    app.get("/", (req,res,next)=>{
        res.status(200).json({message:"Welcome On My Application"})
    })

    app.use("/users" , usersRouter)
    app.use("/notes" , notesRouter)


    app.use("{/*demo}", (req,res,next)=>{
        //res.status(200).json({message:`Url${req.originalUrl} NOT FOUND`})
        throw new Error(`Url${req.originalUrl} NOT FOUND`);

    })

    app.use((err , req , res , next)=>{
        res.status(err.cause || 500).json({message: err.message , stack: err.stack})
    })


    app.listen(port ,()=>{
        console.log(`the server is runnig on port ${port}....⏳`);
        
    })

}




export default bootstrap

