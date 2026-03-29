import mongoose from "mongoose";

const UserShema = mongoose.Schema({
    email: String,
    username: String,
    password: String,
    tasks: [
        {
            title: String,
            isDone: Boolean
        }
    ]
})

export default mongoose.model('User', UserShema)