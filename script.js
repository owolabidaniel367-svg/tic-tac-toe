const grid = document.getElementById("grid-container")

let turn = false
let board = []
let gameState = []

for (let i = 0; i < 3; i++) {

    let rows = []
    let gamerows = []

    for (let j = 0; j < 3; j++) {

        const square = document.createElement("div")
        square.classList.add("grid-item")

        square.dataset.row = i
        square.dataset.column = j

        square.onclick = write

        grid.appendChild(square)

        rows.push(square)
        gamerows.push("emp")
    }

    board.push(rows)
    gameState.push(gamerows)
}
 setTimeout(comp, 400)

function write(e) {

    let x = Number(e.target.dataset.row)
    let y = Number(e.target.dataset.column)

    if (gameState[x][y] === "emp") {

        e.target.innerHTML = "O"
        gameState[x][y] = "O"

        if (checkWin()) {
            setTimeout(() => {
                alert(checkWin())
            }, 500)
            return
        }
       if(isboardfull(gameState)){
        setTimeout(()=>{
            alert("TIE")
        }, 500)
       }

        turn = false

        if (!turn) {
            setTimeout(comp, 400)
        }
    }
}

function comp() {

    let availablePlay = []

    for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {

            if (gameState[i][j] === "emp") {
                availablePlay.push(board[i][j])
            }
        }
    }

    if (availablePlay.length === 0) return

    let random = Math.floor(Math.random() * availablePlay.length)

    let square = availablePlay[random]
    let AImove = findbestmove(gameState)
      let x = AImove[0]
    let y = AImove[1]

    board[x][y].innerHTML = "X"


    gameState[x][y] = "X"

    if (checkWin()) {
        setTimeout(() => {
            alert(checkWin())
        }, 500)
        return
    }
      if(isboardfull(gameState)){
        setTimeout(()=>{
            alert("TIE")
        }, 500)
       }

    turn = true
}

function checkWin() {

    const lines = [

        [[0,0], [0,1], [0,2]],
        [[1,0], [1,1], [1,2]],
        [[2,0], [2,1], [2,2]],

        [[0,0], [1,0], [2,0]],
        [[0,1], [1,1], [2,1]],
        [[0,2], [1,2], [2,2]],

        [[0,0], [1,1], [2,2]],
        [[0,2], [1,1], [2,0]]
    ]

    for (const line of lines) {

        const [[a,b], [c,d], [e,f]] = line

        const first = gameState[a][b]

        if (
            first !== "emp" &&
            first === gameState[c][d] &&
            first === gameState[e][f]
        ) {
            return first + " wins!"
        }
    }

    return null
}
function checkWinBoard(state) {

    const lines = [

        [[0,0], [0,1], [0,2]],
        [[1,0], [1,1], [1,2]],
        [[2,0], [2,1], [2,2]],

        [[0,0], [1,0], [2,0]],
        [[0,1], [1,1], [2,1]],
        [[0,2], [1,2], [2,2]],

        [[0,0], [1,1], [2,2]],
        [[0,2], [1,1], [2,0]]
    ]

    for (const line of lines) {

        const [[a,b], [c,d], [e,f]] = line

        const first =state[a][b]

        if (
            first !== "emp" &&
            first === state[c][d] &&
            first === state[e][f]
        ) {
            return first 
        }
    }

    return null
}
function minimax(state,depth,ismax){
    let result = checkWinBoard(state)
    if(result === "X") return 10 - depth
    if (result === "O") return -10 + depth
    if(isboardfull(state)) return 0
    
    if (ismax) {
        let bestscore = -10000000000
        for (let i = 0; i < 3; i++) {
            for (let j = 0; j < 3; j++) {
              if(state[i][j] === "emp"){
                state[i][j] = "X"
                 let score = minimax(state,depth+1,false)
              bestscore =  Math.max(bestscore,score)
              state[i][j] = "emp"
              }
             

            }
           
            
        }
        return bestscore
    }
    if(!ismax){
          let bestscore = 10000000000
        for (let i = 0; i < 3; i++) {
            for (let j = 0; j < 3; j++) {
              if(state[i][j] === "emp"){
                state[i][j] = "O"
                 let score = minimax(state,depth+1,true)
              bestscore =  Math.min(bestscore,score)
              state[i][j] = "emp"
              }
             

            }
           
            
        }
        return bestscore
    }
        
   
}
function isboardfull(state){
    let value = true
   
    for (let i = 0; i < 3; i++) {
for (let j = 0; j < 3; j++) {
     if(state[i][j] === "emp"){
        value = false
        break
     }
}
        
    }
return value
}
 function findbestmove(board){
    let move = null
    let bestscore = -1000000000000
    for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
           if(board[i][j] === "emp"){
            board[i][j] = "X"
            let score = minimax(board,0,false)
            board[i][j] = "emp"
              if (score > bestscore) {
                    bestscore = score
                    move = [i, j ]
                }
           }
        }
        
    }
    return move
 }