const API_KEY = "GEMINI_API_KEY_HERE";

async function getAnswer() {

    const question =
        document.getElementById("userQuestion")
        .value
        .trim();

    const responseBox =
        document.getElementById("responseBox");

    if (!question) {

        responseBox.innerHTML =
            "⚠️ Please enter a question.";

        return;
    }

    responseBox.innerHTML =
        "🤖 Thinking...";

    try {

        const response = await fetch(

            `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`,

            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({

                    contents: [
                        {
                            parts: [
                                {
                                    text:
                                    `You are an AI Beauty Assistant for Tenali Bridal Beauty Connect.

                                    Your role:
                                    - Help brides with beauty, makeup and skincare advice.
                                    - Suggest bridal packages.
                                    - Recommend salons in Tenali.
                                    - Give wedding beauty tips.
                                    - Keep answers short, friendly and professional.

                                    User Question:
                                    ${question}`
                                }
                            ]
                        }
                    ]

                })

            }

        );

        const data = await response.json();

console.log("Gemini Response:", data);

if (data.error) {
    responseBox.innerHTML =
        "❌ " + data.error.message;
    return;
}
        if (
            data.candidates &&
            data.candidates.length > 0
        ) {

            const answer =
                data.candidates[0]
                .content.parts[0]
                .text;

            responseBox.innerHTML = answer;

        } else {

            responseBox.innerHTML =
                "❌ Unable to generate response.";

        }

    }

    catch (error) {

        console.error(error);

        responseBox.innerHTML =
            "❌ Error connecting to Gemini AI.";

    }

}