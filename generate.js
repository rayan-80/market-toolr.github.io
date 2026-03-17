</> JavaScript
import { openai } from "@/lib/openai";
import { connectDB } from "@/lib/mongodb";
import User from "@/models/User";

export default async function handler(req, res) {
    await connectDB();

    const { link, style, userId } = req.body;

    const user = await User.findById(userId);

    if (user.plan === "free" && user.credits <= 0) {
        return res.status(403).json({ error: "Limit habis" });
    }

    const prompt = `
  Buatkan 5 script affiliate dari produk: ${link}
  dengan gaya ${style}
  Bahasa Indonesia.
  `;

    const ai = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [{ role: "user", content: prompt }],
    });

    user.credits -= 1;
    await user.save();

    res.json({ result: ai.choices[0].message.content });
}