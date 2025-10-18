// tic-tac-toe.js

document.addEventListener('DOMContentLoaded', function() {
    // Exercise 1 - Layout the board
    const board = document.getElementById('board');
    const squares = board.querySelectorAll('div');
    const statusDiv = document.getElementById('status');
    const newGameBtn = document.querySelector('.btn');
    
    // Initialize game state
    let gameState = ['', '', '', '', '', '', '', '', ''];
    let currentPlayer = 'X';
    let gameActive = true;
    
    // Add square class to all board divs
    squares.forEach(square => {
        square.classList.add('square');
    });
    
    // Exercise 2 & 3 - Add click handlers and hover effects
    squares.forEach((square, index) => {
        // Exercise 3 - Mouseover and mouseout events
        square.addEventListener('mouseover', function() {
            if (gameActive && !square.textContent) {
                square.classList.add('hover');
            }
        });
        
        square.addEventListener('mouseout', function() {
            square.classList.remove('hover');
        });
        
        // Exercise 2 & 6 - Click event (with cheating prevention)
        square.addEventListener('click', function() {
            if (gameActive && !square.textContent) {
                // Update square with current player
                square.textContent = currentPlayer;
                square.classList.add(currentPlayer);
                gameState[index] = currentPlayer;
                
                // Check for winner
                checkWinner();
                
                // Switch player
                currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
                
                // Update status if game is still active
                if (gameActive) {
                    statusDiv.textContent = `Current player: ${currentPlayer}`;
                }
            }
        });
    });
    
    // Exercise 4 - Check for winner
    function checkWinner() {
        const winningConditions = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
            [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
            [0, 4, 8], [2, 4, 6] // diagonals
        ];
        
        let roundWon = false;
        
        for (let i = 0; i < winningConditions.length; i++) {
            const [a, b, c] = winningConditions[i];
            if (gameState[a] && gameState[a] === gameState[b] && gameState[a] === gameState[c]) {
                roundWon = true;
                break;
            }
        }
        
        if (roundWon) {
            statusDiv.textContent = `Congratulations! ${currentPlayer} is the Winner!`;
            statusDiv.classList.add('you-won');
            gameActive = false;
            return;
        }
        
        // Check for tie
        if (!gameState.includes('')) {
            statusDiv.textContent = "Game ended in a tie!";
            gameActive = false;
        }
    }
    
    // Exercise 5 - Restart the game
    newGameBtn.addEventListener('click', function() {
        // Reset game state
        gameState = ['', '', '', '', '', '', '', '', ''];
        currentPlayer = 'X';
        gameActive = true;
        
        // Clear squares
        squares.forEach(square => {
            square.textContent = '';
            square.classList.remove('X', 'O');
        });
        
        // Reset status
        statusDiv.textContent = 'Move your mouse over a square and click to play an X or an O.';
        statusDiv.classList.remove('you-won');
    });
});