
const express = require("express");
const dotenv = require("dotenv");

dotenv.config();

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(express.static(__dirname));

// Limit testing to 5 requests per server session
let requestCount = 0;
const MAX_REQUESTS = 5;

// AI Advice API
app.post("/api/advice", async (req, res) => {

    // Check request limit
    if (requestCount >= MAX_REQUESTS) {
        return res.status(429).json({
            error: "Testing limit reached. Restart the server only when necessary."
        });
    }

    requestCount++;

    try {

        // Check API key
        if (!process.env.OPENROUTER_API_KEY) {
            return res.status(500).json({
                error: "API key is not configured."
            });
        }

        const {
            completedTasks,
            totalTasks,
            remainingTasks
        } = req.body;

        // Send request to OpenRouter
        const response = await fetch(
            "https://openrouter.ai/api/v1/chat/completions",
            {
                method: "POST",

                headers: {
                    "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
                    "Content-Type": "application/json",
                    "X-Title": "PR Ready"
                },

                body: JSON.stringify({
                    model: "openrouter/free",

                    messages: [
                        {
                            role: "system",
                            content: "You are a friendly open-source mentor helping beginners prepare their first pull request. Give short, practical and beginner-friendly advice."
                        },
                        {
                            role: "user",
                            content: `The beginner has completed ${completedTasks} out of ${totalTasks} tasks.

Remaining tasks:
${remainingTasks.join("\n")}

Give them helpful advice on what to do next. Keep it beginner-friendly and concise.`
                        }
                    ],

                    max_tokens: 250
                })
            }
        );

        // Read API response
        const data = await response.json();

        // Debugging information
        console.log("OpenRouter HTTP status:", response.status);

        if (!response.ok) {

            console.log("OpenRouter error:", data.error);

            return res.status(response.status).json({
                error: data.error?.message || "AI request failed."
            });
        }

        console.log(
            "OpenRouter response:",
            JSON.stringify(data, null, 2)
        );

        // Extract AI advice
        const advice = data.choices?.[0]?.message?.content;

        if (!advice || !advice.trim()) {
            return res.status(502).json({
                error: "OpenRouter returned an empty response. Check the server terminal."
            });
        }

        // Send advice to website
        res.json({
            advice: advice
        });

    } catch (error) {

        console.error("Server error:", error.message);

        res.status(500).json({
            error: "Unable to connect to the AI service. Please try again."
        });

    }

});

// Start server
app.listen(PORT, () => {
    console.log(`PR Ready is running at http://localhost:${PORT}`);
});
