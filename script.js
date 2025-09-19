// Get all the necessary DOM elements
const guessInput = document.getElementById('guessInput');
const guessBtn = document.getElementById('guessBtn');
const resultDiv = document.getElementById('result');
const resetBtn = document.getElementById('resetBtn');

// Generate a random number between 1 and 100
let secretNumber = Math.floor(Math.random() * 100) + 1;

// Function to handle the user's guess
function checkGuess() {
    const userGuess = parseInt(guessInput.value);

    // Validate the input
    if (isNaN(userGuess) || userGuess < 1 || userGuess > 100) {
        resultDiv.textContent = 'Please enter a valid number between 1 and 100.';
        resultDiv.style.color = 'red';
        return;
    }

    // Compare the guess with the secret number
    if (userGuess === secretNumber) {
        resultDiv.textContent = 'Correct! You guessed the number!';
        resultDiv.style.color = 'green';
        endGame();
    } else if (userGuess < secretNumber) {
        resultDiv.textContent = 'Too low!';
        resultDiv.style.color = 'orange';
    } else {
        resultDiv.textContent = 'Too high!';
        resultDiv.style.color = 'red';
    }
}

// Function to end the game
function endGame() {
    guessInput.disabled = true;
    guessBtn.disabled = true;
    resetBtn.style.display = 'block';
}

// Function to reset the game
function resetGame() {
    // Generate a new secret number
    secretNumber = Math.floor(Math.random() * 100) + 1;

    // Reset the UI
    guessInput.value = '';
    resultDiv.textContent = '';
    resultDiv.style.color = 'black';
    guessInput.disabled = false;
    guessBtn.disabled = false;
    resetBtn.style.display = 'none';
}

// Add event listeners to the buttons
guessBtn.addEventListener('click', checkGuess);
resetBtn.addEventListener('click', resetGame);

// Add event listener for "Enter" key press on the input field
guessInput.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        event.preventDefault(); // Prevents the default action of the enter key
        checkGuess();
    }
});