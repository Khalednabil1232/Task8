
import successResponse from "../../common/utils/success.res.js";
import * as db_service from "../../DB/DB.service.js"
import userModel from "../../DB/models/user.model.js"
import bcrypt from "bcryptjs";
import CryptoJS from "crypto-js";
import jwt from "jsonwebtoken";


//-1 User Sign Up 
export const signUp = async (req , res , next)=>
{
    const {email , name , password , phone , age} = req.body
    if( await  db_service.findOne({model:userModel , filter:{email}}))
        {
    throw new Error("email already exists" , {cause:409});
}

   const hashedPassword = bcrypt.hashSync(password, 8); // 8 = salt rounds

    const encryptedPhone = CryptoJS.AES.encrypt(
    String(phone),
    String(process.env.PHONE_SECRET)
    ).toString();

    const user = await db_service.create({model:userModel ,data:{email , name , password:hashedPassword , phone:encryptedPhone , age} })
    successResponse({res , status:200 , message: "User added Successfully 👌 ",data:user})

}


//-2 User Sign IN
export const login = async (req, res, next) => 
{
const {email , password } = req .body
const user = await db_service.findOne({model:userModel  , filter:{email}})
if(!user)
{
    throw new Error("email not exist" , {cause:409});
}
const isPasswordValid = bcrypt.compareSync(password, user.password);
    if (!isPasswordValid) {
        throw new Error("Invalid emali or  password", { cause: 400 });
    }

const token = jwt.sign({ userId: user._id }, "secret", {
expiresIn: "1h",
});
successResponse({ res, status:200, message:"login Succssfully", data:token })

}


//-3 Update User
export const updateUser = async (req, res, next) => {
    const { email, password, name, age } = req.body;

    const userId = req.userId; 
    console.log(userId);

if (password) {
    throw new Error("Password cannot be updated", { cause: 400 });
}

if (email) {
    const isEmailExist = await db_service.findOne({
        model: userModel,
        filter: { email },
    });


    if (isEmailExist) {
        throw new Error("Email already exists", { cause: 409 });
    }
}

const user = await db_service.findByIdAndUpdate({
    model: userModel,
    id: userId,
    data: { name, email, age },
});
return successResponse({
    res,
    status: 200,
    message: "User updated successfully",
    data: user,
});
};

//-4 Delete User
export const deleteUser = async (req, res, next) => {
    const userId = req.userId; 
    console.log(userId);
const user =await db_service.findByIdAndDelete({model:userModel , id:userId})

if(!user)
    {
    throw new Error("user not found" , {cause:404});
    
}
successResponse({res , status:201 , message:"user deleted"})
};

//-5 User Details
export const getUser = async (req, res, next) => {
    const userId = req.userId; 
    console.log(userId);
    const user = await db_service.findById({model:userModel , id:userId})
if(!user)
    {
        throw new Error("user not found" , {cause:404});
    }
successResponse({res , status:201 , data:user})
};
