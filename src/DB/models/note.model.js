import mongoose, { Types } from "mongoose";

const noteSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        validate: {
            validator: function (value) {
                return value !== value.toUpperCase();
            },
            message: "Title must not be all uppercase"
        }
    },
    content: {
        type: String,
        required: true
    },
    userId:
        {
            type:Types.ObjectId,
            required:true,
            ref:"user"
        }

    },
    {
        timestamps:true
    }
)

const noteModel = mongoose.models.note || mongoose.model("note" ,noteSchema)

export default noteModel