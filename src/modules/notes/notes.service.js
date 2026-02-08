
import mongoose from "mongoose"
import successResponse from "../../common/utils/success.res.js"
import * as db_service from "../../DB/DB.service.js" 
import noteModel from "../../DB/models/note.model.js"
import userModel from "../../DB/models/user.model.js"


//-1
export const getNotesWithID = async (req , res , next)=>{
    const {title , content} = req.body
    const  userId = req.userId 
    console.log(userId);
    
    if(!await db_service.findById({model:userModel , id:userId}))
    {
        throw new Error("user not exist" , {cause:404});
    }
    const note = await db_service.create({model:noteModel , data:{title ,content , userId}})
    successResponse({res , status:200 , data:note})
}



//-2
export const updateNote = async (req, res, next) => {
    const { nodeId } = req.params;
    const { title, content } = req.body;
    const userId = req.userId;

    const note = await db_service.findById({
        model: noteModel,
        id: nodeId
    });

    if (!note) {
        throw new Error("note not found", { cause: 404 });
    }

    if (note.userId.toString() !== userId) {
        throw new Error("You are not the owner", { cause: 403 });
    }

    await db_service.findByIdAndDelete({
        model: noteModel,
        id: nodeId
    })
    const newNote = await db_service.create({
        model: noteModel,
        data: {
            title,
            content,
            userId
        }
    });

    successResponse({
        res,
        status: 201,
        data: newNote
    });
}


//-3
export const putNote=async (req , res , next)=>
{
    const { nodeId } = req.params;
    const { title, content } = req.body;
    const userId = req.userId; 

    const note = await db_service.findById({ model: noteModel, id: nodeId });

    if (!note) {
        throw new Error("note not found", { cause: 404 });
    }

    
    if (note.userId.toString() !== userId) {
        throw new Error("You are not the owner", { cause: 403 });
    }

    const updatedNote = await db_service.findByIdAndUpdate({
        model: noteModel,
        id: nodeId,
        data: { title, content  , userId},
    });

    successResponse({ res, status: 200, data: updatedNote });
}

//-4
export const updateTitle = async (req, res, next) => {
    const { title } = req.body;
    const userId = req.userId;

    if (!title) {
        throw new Error("Title is required", { cause: 400 });
    }

    const updatedNotes = await db_service.updateMany({
        model: noteModel,
        filter: {  userId: new mongoose.Types.ObjectId(userId) },
        up: { $set:{title}  } 
    });

    successResponse({ res, status: 200, message: "Updated ✅" });
};


//-5
export const deleteOneNote = async (req, res, next) => {   
    const { nodeId } = req.params; 
    const userId = req.userId;

    const note = await db_service.findById({ model: noteModel, id: nodeId });

    if (!note) {
        throw new Error("note not found", { cause: 404 });
    }

    if (note.userId.toString() !== userId) {
        throw new Error("You are not the owner", { cause: 403 });
    }

    const deletedNote = await db_service.findByIdAndDelete({ model: noteModel, id: nodeId });
    successResponse({ res, status: 200, data: deletedNote, message: "Note deleted successfully" });
};

//-6
export const getNotesPaginated = async (req, res, next) => {
    try {
        const userId = req.userId;
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 5;
        const skip = (page - 1) * limit;

        const notes = await db_service.find({
            model: noteModel,
            filter: { userId: new mongoose.Types.ObjectId(userId) },
            options: {
                skip,
                limit,
                sort: { createdAt: -1 }
            }
        });
        if (!notes.length) {
            return successResponse({
                res,
                status: 200,
                message: "No notes found",
                data: []
            });
        }

        successResponse({
            res,
            status: 200,
            data: notes
        });
    } catch (err) {
        next(err);
    }
};

//-7
export const getNoteId = async (req, res, next) => {

    const noteId = req.params.noteId;
    const userId = req.userId; 

    const note = await db_service.findById({ model: noteModel, id: noteId });

    if (!note) {
        throw new Error("Note not found");
    }

    if (note.userId.toString() !== userId) {
        throw new Error("You are not allowed to view this note");
    }

    successResponse({ res, status: 200, data: note });

};


//-8
export const getNoteContent = async (req, res, next) => {

    const { content } = req.query;   
    const userId = req.userId;       

    if (!content) {
        throw new Error("Content query is required", { cause: 400 });
    }

    const note = await db_service.findOne({
        model: noteModel,
        filter: { content, userId: new mongoose.Types.ObjectId(userId) }
    });

    if (!note) {
        throw new Error("Note not found", { cause: 404 });
    }

    successResponse({ res, status: 200, data: note });
};


//-9 
export const getNotesWithEmail = async (req, res, next) => {

    const userId = req.userId; 

    const notes = await db_service.find({
        model: noteModel,
        filter: { userId: new mongoose.Types.ObjectId(userId) },
        options: {
        select: "title userId createdAt", 
        populate: {
        path: "userId",
        select: "email", 
        model: userModel
    }
}
    });

    successResponse({ res, status: 200, data: notes });
};

//-10  Ai Helped Me
export const getNotesAggregate = async (req, res, next) => {
    const userId = req.userId;
    const { title } = req.query;

    const matchStage = {
        userId: new mongoose.Types.ObjectId(userId)
    };

    if (title) {
        matchStage.title = { $regex: title, $options: "i" };
    }

    const notes = await noteModel.aggregate([
        {
            $match: matchStage
        },

        {
            $lookup: {
                from: "users",          // اسم collection في MongoDB
                localField: "userId",
                foreignField: "_id",
                as: "user"
            }
        },

        {
            $unwind: "$user"
        },

        {
            $project: {
                title: 1,
                userId: 1,
                createdAt: 1,
                "user.name": 1,
                "user.email": 1
            }
        }
    ]);

    successResponse({
        res,
        status: 200,
        data: notes
    });
};

//-11
export const deleteAllUserNotes = async (req, res, next) => {

        const userId = req.userId; 
        const result = await noteModel.deleteMany({ userId: new mongoose.Types.ObjectId(userId) });
        successResponse({
            res,
            status: 200,
            message: `Deleted ${result.deletedCount} notes successfully`
        });

};
