const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const choices = ["rock", "paper", "scissors"];

function getWinner(userChoice, computerChoice) {
    if (userChoice === computerChoice) return "draw";
    if (
        (userChoice === "rock" && computerChoice === "scissors") ||
        (userChoice === "paper" && computerChoice === "rock") ||
        (userChoice === "scissors" && computerChoice === "paper")
    ) return "win";
    return "lose";
}

app.post("/play", (req, res) => {
    const { userChoice } = req.body;
    const computerChoice = choices[Math.floor(Math.random() * choices.length)];
    const result = getWinner(userChoice, computerChoice);
    res.json({ userChoice, computerChoice, result });
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
