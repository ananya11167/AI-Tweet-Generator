const express = require("express");
const dotenv = require("dotenv");
const Groq = require("groq-sdk");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY
});

app.use(express.json());
app.use(express.static("public"));

app.post("/generate", async (req, res) => {

    try {

        const { topic, audience, tone, style } = req.body;

        if (!topic || !audience || !tone || !style) {
            return res.status(400).json({
                success: false,
                message: "Please fill all fields."
            });
        }

        const prompt = `
You are an expert social media writer specializing in X (Twitter).

Create an engaging tweet based on:

Topic: ${topic}
Target Audience: ${audience}
Tone: ${tone}
Style: ${style}

Requirements:
- Keep the tweet concise and engaging.
- Make it sound natural, not robotic.
- Use a strong opening hook.
- Include 2 to 4 relevant hashtags.
- Encourage engagement when appropriate.
- Do not use unnecessary hashtags.
- Return ONLY the tweet.
`;

        const completion = await groq.chat.completions.create({

            messages: [
                {
                    role: "user",
                    content: prompt
                }
            ],

            model: "llama-3.1-8b-instant",
            temperature: 0.8

        });

        res.json({

            success: true,

            tweet: completion.choices[0].message.content

        });

    } catch (error) {

        console.error("Groq Error:", error);

        res.status(500).json({

            success: false,

            message: "Failed to generate tweet."

        });

    }

});

app.get("/", (req, res) => {

    res.sendFile(__dirname + "/public/index.html");

});

app.listen(PORT, () => {

    console.log(`🚀 AI Tweet Generator running on http://localhost:${PORT}`);

});