````markdown
# Tic Tac Toe AI 🎮

A browser-based Tic Tac Toe game built with vanilla JavaScript featuring an unbeatable AI powered by the Minimax algorithm.

---

## Features ✨

- Interactive 3×3 Tic Tac Toe board
- Human vs Computer gameplay
- Unbeatable AI using Minimax
- Win detection system
- Recursive game tree search
- Smart move evaluation
- Dynamic DOM generation

---

## Technologies Used 🛠️

- HTML
- CSS
- JavaScript

No libraries or frameworks required.

---

## How It Works 🧠

The AI uses the **Minimax Algorithm**, a recursive decision-making algorithm commonly used in turn-based games.

The algorithm:

1. Simulates every possible move
2. Predicts future game states
3. Scores each possible outcome
4. Chooses the move with the best guaranteed result

### Score System

| Result | Score |
|---|---|
| AI Wins | `+10` |
| Player Wins | `-10` |
| Draw | `0` |

Depth is also considered so the AI:
- prefers faster wins
- delays losses as long as possible

---

## Project Structure 📂

```text
project/
│
├── index.html
├── style.css
└── script.js
```

---

## Core Functions 🔥

### `write()`
Handles player moves and updates the board state.

### `comp()`
Executes the AI move using Minimax.

### `checkWin()`
Checks if a player has won on the live board.

### `checkWinBoard(board)`
Checks terminal states during Minimax simulations.

### `minimax(board, depth, isMaximizing)`
Recursive AI search algorithm.

### `findbestmove(board)`
Finds the optimal move for the AI.

---

## Minimax Overview 🌳

The AI recursively explores all possible future game states.

For every move:
- the AI tries to maximize the score
- the player tries to minimize the score

This creates a complete game tree search that guarantees optimal play.

---

## Future Improvements 🚀

Possible upgrades:
- This is just a project to understand the minimax algorithm to build my chessAi

## Learning Goals 📚

This project demonstrates:
- recursion
- backtracking
- game state management
- DOM manipulation
- decision trees
- adversarial search algorithms

---


## Author ✍️
OWOLABI DANIEL OLATUNJI
Built as a JavaScript AI learning project.
````
