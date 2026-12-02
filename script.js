const gameBoard = (function () {
let tiles = [0,0,0,0,0,0,0,0,0]
let winningCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
]

return { tiles, winningCombinations }
})()

const players = (function () {
let player1 = []
let player2 = []
return { player1, player2 }
})()

const gameFlow = (function (){

function gameFlow() {
    let currentPlayer = 1
    let counter = 0
    const cells = document.querySelectorAll("#tictac .cell")

    cells.forEach((cell, index) => {
        cell.onclick = () => {
            if (counter === 9 || gameBoard.tiles[index] !== 0) return

            if (currentPlayer === 1) {
                gameBoard.tiles[index] = 1
                players.player1.push(index)
                displayController.xoxo(index, "x")
            } else {
                gameBoard.tiles[index] = 2
                players.player2.push(index)
                displayController.xoxo(index, "o")
            }
            counter++

            if (gameWin()) {
                cells.forEach(cell => {
                    cell.onclick = null
                })
                return gameFlow()
            }

            if (counter == 9) {
                console.log("It's a tie")
                cells.forEach(cell => {
                    cell.onclick = null
                })
                return
            }

            if (currentPlayer == 1) {
                currentPlayer = 2
            } else {
                currentPlayer = 1
            }
        }
    })
}

function gameWin(){
    for (const winC of gameBoard.winningCombinations) {
        if (winC.every(item => players.player1.includes(item))) {
            document.getElementById("result").innerHTML = `Previous Result : Player 1 wins with winning combination: ${winC.join(", ")}`
            const score = document.getElementById("score1")
            score.innerHTML = String(Number.parseInt(score.innerHTML, 10) + 1)
            displayController.resetGame()
            return true
        }
        if (winC.every(item => players.player2.includes(item))) {
            document.getElementById("result").innerHTML = `Previous Result : Player 2 wins with winning combination: ${winC.join(", ")}`
            const score = document.getElementById("score2")
            score.innerHTML = String(Number.parseInt(score.innerHTML, 10) + 1)
            displayController.resetGame()
            return true
        }
    }

    return false
}

return { gameFlow, gameWin }
})()

const displayController = (function () {
    function renderBoard() {
        const board = document.getElementById("tictac")
        board.replaceChildren()
        for (let i = 0; i < 9; i++) {
            const cell = document.createElement("div")
            cell.classList.add("cell")
            board.appendChild(cell)
        }
    }

    function xoxo(index, symbol) {
        const cell = document.querySelectorAll("#tictac .cell")[index]
        const icon = document.createElement("img")
        icon.src = `icons/alpha-${symbol}.svg`
        cell.appendChild(icon)
    }

    function resetScore() {
        document.getElementById("score1").innerHTML = "0"
        document.getElementById("score2").innerHTML = "0"
    }

    function resetGame() {
        document.querySelectorAll("#tictac .cell").forEach(cell => {
            cell.innerHTML = ""
        })
        gameBoard.tiles.fill(0)
        players.player1.length = 0
        players.player2.length = 0
    }

    document.getElementById("score-button").addEventListener("click", resetScore)
    document.getElementById("reset-button").addEventListener("click", () => {
        resetGame()
        gameFlow.gameFlow()
    })

    return { renderBoard, xoxo, resetScore, resetGame }
})()

displayController.renderBoard()
gameFlow.gameFlow()
