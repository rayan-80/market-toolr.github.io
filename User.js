</> JavaScript
import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
    email: String,
    password: String,
    plan: { type: String, default: "free" },
    credits: { type: Number, default: 5 }
});

export default mongoose.models.User || mongoose.model("User", UserSchema);