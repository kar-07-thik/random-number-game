const inputBox = document.getElementById("inputBox")
const btn = document.getElementById("btn")
const result = document.getElementById("result")
const motivate = document.getElementById("motivate")
const Count = document.getElementById("count")

let randomNumber = Math.floor(Math.random() * 10) + 1
let attempt = 3
const inputBoxRegex = /^[1-9]$/
const inputError = document.getElementById("inputError")


btn.addEventListener("click", function () {

   if (inputBoxRegex.test(inputBox.value)) {
      inputError.style.display = 'none'
    }
    else {
      inputError.style.display = 'block'
      return
    }

  if (inputBox.value == randomNumber) {
    alert("Contratulation you got correct answer🎉")
    setTimeout(function(){
      location.reload()
    },2000)
  }
  else {
    attempt--
    result.textContent = "Worng"
    Count.textContent = attempt
  }
  if (attempt == 2) {
    result.textContent = "Your last two choice 🤔"
  }
  if (attempt == 1) {
    result.textContent = "last one 🥶"
  }
  if (attempt <= 0) {
    result.style.color = 'red'
    result.textContent = "Game Over :("
    motivate.textContent = "Better luck next time /Ans:" + randomNumber
    setTimeout(function () {
      location.reload()
    }
      , 3000
    )

  }
})



