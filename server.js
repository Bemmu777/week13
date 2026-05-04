const express = require('express');
const path = require('path');
const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

app.get('/', (request, response) => {
    response.sendFile(path.join(__dirname, 'index.html'));
});

app.post('/bmi', (request, response) => {
    const heightCm = Number(request.body.height);
    const weightKg = Number(request.body.weight);

    if (!heightCm || !weightKg) {
        return response.status(400).send('Please provide both height and weight.');
    }

    const heightM = heightCm / 100;
    const bmi = Number((weightKg / (heightM * heightM)).toFixed(2));

    let category = 'Normal weight';
    if (bmi < 18.5) {
        category = 'Underweight';
    } else if (bmi >= 25) {
        category = 'Overweight';
    }

    response.json({ bmi, category });
});

const port = 3000;

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});