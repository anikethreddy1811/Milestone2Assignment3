declare function setQuestion(questionNumber: number): void

function showQuestion(questionNumber: number): void {
    try {
        setQuestion(questionNumber)
        const question = document.querySelector("#question")!.textContent
        const options = [1, 2, 3, 4]
            .map((number) => document.querySelector(`#option${number}`)!.textContent)
            .join(" | ")
        console.log(`setQuestion(${questionNumber}): ${question}`)
        console.log(`Options: ${options}`)
    } catch (error) {
        console.error(`setQuestion(${questionNumber}):`, error)
    }
}

showQuestion(0)
showQuestion(1)
showQuestion(5)
