import mongoose from "mongoose";

const noteSchema = new mongoose.Schema(
{
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },
    text: {
        type: String,
        required: true
    }
},
{ timestamps: true }
);

export default mongoose.model("Note", noteSchema);