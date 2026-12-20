import { christmasMessages } from '../data/christmasMessages'

let bag = []
let lastMessage = ''

function shuffle(list) {
  const next = [...list]
  for (let i = next.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    const temp = next[i]
    next[i] = next[j]
    next[j] = temp
  }
  return next
}

function refillBag() {
  bag = shuffle(christmasMessages)
  if (bag.length > 1 && bag[0] === lastMessage) {
    const swapIndex = bag.findIndex((message) => message !== lastMessage)
    const temp = bag[0]
    bag[0] = bag[swapIndex]
    bag[swapIndex] = temp
  }
}

export function pickMessage() {
  if (bag.length === 0) {
    refillBag()
  }
  const message = bag.pop()
  lastMessage = message
  return message
}
