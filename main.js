const cells = document.querySelectorAll('.tic-tac-toe__cell')
const reset = document.querySelector('.tic-tac-toe__reset')
const message = document.querySelector('.tic-tac-toe__message')
let gameOver = false

const winCombinations = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6]
]

// выводим сообщение
function showMessage(text) {
  message.textContent = text
}

// обработка клика игрока
cells.forEach(cell => {
  cell.addEventListener('click', () => {
    if (cell.textContent !== '' || gameOver) return

    cell.textContent = 'X'

    // Проверка победы игрока
    if (checkWinner()) {
      showMessage('Победа игрока!')
      gameOver = true
      return
    }

    // Проверка ничьей
    if (isDraw()) {
      showMessage('Ничья')
      gameOver = true
      return
    }

    // Если победы и ничьей нет — ходит AI
    setTimeout(aiMove, 200)
  })
})

// ход компьютера
function aiMove() {
  if (gameOver) return

  const emptyCells = [...cells].filter(c => c.textContent === '')
  if (emptyCells.length === 0) return

  const randomCell = emptyCells[Math.floor(Math.random() * emptyCells.length)]
  randomCell.textContent = 'O'

  if (checkWinner()) {
    showMessage('Победа компьютера!')
    gameOver = true
    return
  }

  if (isDraw()) {
    showMessage('Ничья')
    gameOver = true
  }
}

// проверка победителя
function checkWinner() {
  for (let combo of winCombinations) {
    const [a, b, c] = combo

    if (
      cells[a].textContent !== '' &&
      cells[a].textContent === cells[b].textContent &&
      cells[a].textContent === cells[c].textContent
    ) {
      cells[a].classList.add('win')
      cells[b].classList.add('win')
      cells[c].classList.add('win')
      return true
    }
  }
  return false
}

// проверка ничьей
function isDraw() {
  return [...cells].every(cell => cell.textContent !== '')
}

// новая игра
reset.addEventListener('click', () => {
  cells.forEach(cell => {
    cell.textContent = ''
    cell.classList.remove('win') // убираем класс победы
    cell.style.background = ''
  })
  gameOver = false
  message.textContent = ''
})