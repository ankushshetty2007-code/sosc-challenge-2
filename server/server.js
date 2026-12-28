
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const app = express();
const path = require("path");

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "..", "frontend")));

app.post("/api/explain", async (req, res) => {
    try {
        const { title, body } = req.body;

        if (!title) {
            return res.status(400).json({
                error: "Issue title is required."
            });
        }

        if (!process.env.OPENROUTER_API_KEY) {
            return res.status(500).json({
                error: "API key is not configured."
            });
        }

        const response = await fetch(
            "https://openrouter.ai/api/v1/chat/completions",
            {
                method: "POST",
                headers: {
                    "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    model: process.env.AI_MODEL,
                    messages: [
                        {
                            role: "system",
                            content: "You are ContribEasy, an assistant that explains open-source GitHub issues to beginners using simple English. Explain the problem, what needs to be fixed, skills required, a possible approach, and difficulty level."
                        },
                        {
                            role: "user",
                            content: `Issue title: ${title}\n\nIssue description: ${body || "No description provided."}`
                        }
                    ]
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            return res.status(response.status).json({
                error: data.error?.message || "AI request failed."
            });
        }

        res.json({
            explanation: data.choices?.[0]?.message?.content ||
                "No explanation was returned."
        });

    } catch (error) {
        console.error("Server error:", error);

        res.status(500).json({
            error: "Something went wrong while explaining the issue."
        });
    }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`ContribEasy server running at http://localhost:${PORT}`);
});
