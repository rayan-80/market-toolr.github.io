</> JavaScript
import mongoose from "mongoose";

const HistorySchema = new mongoose.Schema({
    userId: String,
    type: String,
    content: String,
    createdAt: { type: Date, default: Date.now }
});

export default mongoose.models.History || mongoose.model("History", HistorySchema);