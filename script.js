let num1, num2, operator, correctAnswer;
let score = 0;

const operators = ['+', '-', '*'];

function generateQuestion() {
    num1 = Math.floor(Math.random() * 11);
    num2 = Math.floor(Math.random() * 11);
    operator = operators[Math.floor(Math.random() * operators.length)];

    switch (operator) {
        case '+':
            correctAnswer = num1 + num2;
            break;

        case '-':
            correctAnswer = num1 - num2;
            break;
        
        case '*':
            correctAnswer = num1 * num2;
            break;
    }

    document.getElementById('question').textContent = `${num1} ${operator} ${num2} = ?`;
    document.getElementById('answer').value = '';
}

function checkAnswer() {
    const userAnswer = Number(document.getElementById('answer').value);

    let messageText;
    let messageColor;

    if (userAnswer === correctAnswer) {
        score++;
        messageText = "Correct!";
        messageColor = "green";
    } else {
        messageText = `Wrong! Correct answer is ${correctAnswer}.`;
        messageColor = "red";
    }

    document.getElementById('score').textContent = score;

    if (score >= 5) {
        document.getElementById('div-questions').style.display = 'none';
        document.getElementById('div-success').style.display = 'block';
        return;
    }

    generateQuestion();

    const message = document.getElementById('message');
    message.textContent = messageText;
    message.style.color = messageColor;
}

function playAgain() {
    score = 0;

    document.getElementById('score').textContent = score;
    document.getElementById('message').textContent = '';
    document.getElementById('div-success').style.display = 'none';
    document.getElementById('div-questions').style.display = 'block';
    document.getElementById('answer').value = '';
    generateQuestion();
}

generateQuestion();
