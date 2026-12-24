const questionTag : Element = document.querySelector("#question")!

const option1Button : Element = document.querySelector("#option1")!
const option2Button : Element = document.querySelector("#option2")!
const option3Button : Element = document.querySelector("#option3")!
const option4Button : Element = document.querySelector("#option4")!

const prevButton : Element = document.querySelector("#prev-button")!
const nextButton : Element = document.querySelector("#next-button")!

const result : Element = document.querySelector("#result")!


const questionsList = [
    {
        question: "1. When is christmas?",
        option1: "Jan 18",
        option2: "Dec 18",
        option3: "Jan 25",
        option4: "Dec 25",

        correct: "option4"
    },

    {
        question: "2. Longest Bone in Human Body",
        option1: "Femur",
        option2: "Ribs",
        option3: "Spine",
        option4: "Forearm",

        correct: "option1"
    },
    {
        question: "3. What gives leaf it's green colour",
        option1: "CO2",
        option2: "Chlorophyll",
        option3: "Haemoglobin",
        option4: "O2",

        correct: "option2"
    },
    {
        question: "4. What is the fruit with most amount of protien",
        option1: "Guava",
        option2: "Mango",
        option3: "Watermelon",
        option4: "Banana",

        correct: "option1"
    },
    {
        question: "5. What is steve jobs known for?",
        option1: "Providing jobs",
        option2: "CEO of Apple",
        option3: "Verstaile Dressing",
        option4: "Gandhi look-alike",

        correct: "option2"
    },

]

function setQuestion(questionNumber: number) : void {
    if(questionNumber > 4 || questionNumber < 0){
        console.log("Invalid Range")
        return;
    }

    const currQuestion = questionsList[questionNumber]

    questionTag.textContent = currQuestion.question

    option1Button.textContent = currQuestion.option1
    option2Button.textContent = currQuestion.option2
    option3Button.textContent = currQuestion.option3
    option4Button.textContent = currQuestion.option4
}

function onClickOption(e: Event): void{
    const target = e.target as HTMLElement
    const selectedOption = target.id

    const currQuestion = questionsList[currQuestionNumber]

    if(selectedOption === currQuestion.correct){
        result.textContent = "Correct Answer!"
    }else result.innerHTML = "Wrong Answer :(<br>Good guess tho, try again :)"
}


let currQuestionNumber = 0
setQuestion(currQuestionNumber)

prevButton.addEventListener("click", ()=>{
    currQuestionNumber = (currQuestionNumber - 1 + 5)%5
    setQuestion(currQuestionNumber)
    result.textContent = ""
})

nextButton.addEventListener("click", ()=>{
    currQuestionNumber = (currQuestionNumber + 1)%5
    setQuestion(currQuestionNumber)
    result.textContent = ""
})

option1Button.addEventListener("click", onClickOption)
option2Button.addEventListener("click", onClickOption)
option3Button.addEventListener("click", onClickOption)
option4Button.addEventListener("click", onClickOption)


