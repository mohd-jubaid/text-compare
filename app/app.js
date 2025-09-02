const express = require('express')
const app = express()
app.use(express.urlencoded({ extended: true }))
app.use(express.json())
require('colors');
const Diff = require('diff');
var cors = require('cors')
app.use(cors())

app.post('/text', (req, res) => {
  if (req.body.firstText && req.body.secondText) {
    const diff = Diff.diffWords(req.body.firstText, req.body.secondText);
    let totalWords = getCount(req.body.firstText)
    let typedWords = getCount(req.body.secondText)
    let halfMistakes = diff.filter(item => item.added && item.value !== '\n').length
    let fullMistakes = 0
    diff.filter((data) => {
      if (data.removed) {
        let findCurrentIndex = diff.findIndex(item => item.value === data.value)
        let nextIndex = diff[findCurrentIndex + 1]
        if (!nextIndex.added) {
          let countWords = getCount(data.value)
          fullMistakes = fullMistakes + countWords
        }
      }
    })
    let totalMistakes = fullMistakes + (halfMistakes / 2)
    return res.send({ totalWords, typedWords, halfMistakes, fullMistakes, totalMistakes, textCompare: diff })
  } else {
    return res.status(400).send("Invalid input, enter both text.")
  }
})

function getCount(str) {
  return str.split(' ').filter(function (num) {
    return num != ''
  }).length;
}

app.listen(8000, () => {
  console.log("Server is running on port 8000")
})



