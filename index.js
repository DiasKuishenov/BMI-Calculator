const fs = require("fs");
const express = require("express");

const app = express();

function showResult(res, message, color, status = 200) {
    const html = fs.readFileSync(__dirname + "/index.html", "utf8");
    const result = `<div class="result ${color}" role="status">${message}</div>`;

    res.status(status).send(html.replace("<!-- RESULT -->", result));
}

app.use(express.urlencoded({ extended: false }));

app.get("/style.css", (req, res) => {
    res.sendFile(__dirname + "/style.css");
});

app.get("/", (req, res) => {
    res.sendFile(__dirname + "/index.html");
});

app.post("/calculate-bmi", (req, res) => {
    const weight = Number(req.body?.weight);
    const height = Number(req.body?.height);

    if (!Number.isFinite(weight) || !Number.isFinite(height) ||
        weight <= 0 || height <= 0) {
        return showResult(res, "Invalid weight or height", "error", 400);
    }

    const bmi = weight / (height ** 2);

    if (!Number.isFinite(bmi) || bmi <= 0) {
        return showResult(res, "Invalid BMI result", "error", 400);
    }

    let category;
    let color;

    if (bmi < 18.5) {
        category = "Underweight";
        color = "blue";
    } else if (bmi < 25) {
        category = "Normal weight";
        color = "green";
    } else if (bmi < 30) {
        category = "Overweight";
        color = "yellow";
    } else {
        category = "Obese";
        color = "red";
    }

    showResult(res, "Your BMI: " + bmi.toFixed(2) + " - " + category, color);
});

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});