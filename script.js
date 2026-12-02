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
    let i = 1
    let j = 0
    let hasWinner = false

    while(i <= 9){
    if(j == 0){
        let choice = prompt(`Current board: ${JSON.stringify(gameBoard.tiles)}\nEnter a number between 1 and 9`)
        let parsedChoice = Number.parseInt(choice, 10)
        while (choice === null || Number.isNaN(parsedChoice) || parsedChoice < 1 || parsedChoice > 9 || gameBoard.tiles[parsedChoice - 1] !== 0){
            choice = prompt(`Current board: ${JSON.stringify(gameBoard.tiles)}\nInvalid choice. Enter an unoccupied number between 1 and 9`)
            parsedChoice = Number.parseInt(choice, 10)
        }   
         choice = parsedChoice
         gameBoard.tiles[choice - 1] = 1
         players.player1.push(choice - 1)
        j =1

    }
    else{
        let choice = prompt(`Current board: ${JSON.stringify(gameBoard.tiles)}\nEnter a number between 1 and 9`)
        let parsedChoice = Number.parseInt(choice, 10)
        while (choice === null || Number.isNaN(parsedChoice) || parsedChoice < 1 || parsedChoice > 9 || gameBoard.tiles[parsedChoice - 1] !== 0) {
            choice = prompt(`Current board: ${JSON.stringify(gameBoard.tiles)}\nInvalid choice. Enter an unoccupied number between 1 and 9`)
            parsedChoice = Number.parseInt(choice, 10)
        }
        choice = parsedChoice
        gameBoard.tiles[choice - 1] = 2
        players.player2.push(choice - 1)
        j = 0
    }

    if (gameWin()) {
        hasWinner = true
        break
    }

    i++
}

if (hasWinner) return
console.log("It's a tie!")
}

function gameWin(){
    for (const winC of gameBoard.winningCombinations) {
        if (winC.every(item => players.player1.includes(item))) {
            console.log(`Player 1 wins with winning combination: ${winC.join(", ")}`)
            return true
        }
        if (winC.every(item => players.player2.includes(item))) {
            console.log(`Player 2 wins with winning combination: ${winC.join(", ")}`)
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

    return { renderBoard }
})()

displayController.renderBoard()
gameFlow.gameFlow()
