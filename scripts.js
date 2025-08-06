const rock = document.querySelector(".rock");
const paper = document.querySelector(".paper");
const scissors = document.querySelector(".scissors");
const result = document.querySelector(".result");
const yourScore = document.querySelector(".yourScore");
const machineScore = document.querySelector(".machineScore");
const resetButton = document.querySelector(".reset");

const playHuman = (humanChoice) => {
    console.log("Jogada do humano: " + humanChoice);
    const machineChoice = playMachine();
    console.log("Jogada da máquina: " + machineChoice);
    playRound(humanChoice, machineChoice);
}
const playMachine = () => {

const choices = ["rock", "paper", "scissors"];
const randomIndex = Math.floor(Math.random() * 3);
const machineChoice = choices[randomIndex];
    return machineChoice
}

const playRound = (human, machine) => {

    if(human === machine){
        result.innerHTML = `A máquina escolheu ${machine}! Empate!`;
    } else if(
        (human === "rock") && (machine ==="scissors") ||
        (human === "paper") && (machine === "rock") ||
        (human === "scissors") && (machine === "paper")
    ) {
        result.innerHTML = `A máquina escolheu ${machine}! Você ganhou!`;
        let yourScoreValue = parseInt(yourScore.textContent);
        yourScoreValue += 1;
        yourScore.innerHTML = yourScoreValue;
    } else {
        result.innerHTML = `A máquina escolheu ${machine}! Você perdeu!`;
        let machineScoreValue = parseInt(machineScore.textContent);
        machineScoreValue += 1;
        machineScore.innerHTML = machineScoreValue;
    }
}

resetButton.addEventListener("click", () => {
    yourScore.innerHTML = "0";
    machineScore.innerHTML = "0";
    result.innerHTML = ""; 
})

// if(humanChoice === choices[randomIndex]){
//     alert("empate")
// }
//     console.log("Jogada da máquina: " + machineChoice);


// const sortear = document.querySelector(".sortear")
// const resultado = document.querySelector(".resultado")

// function getRandomIntInclusive() {
// const min = document.querySelector(".de").value
// const max = document.querySelector(".ate").value

// if(max < min){
//     alert("Ateção, intervalo inválido, pois o valor superior deve ser maior que o valor inferior")
// }else{
// const arred = Math.floor(Math.random() * (max - min + 1))
// const numero = Number(arred) + Number(min)

// resultado.innerHTML = numero
// console.log(numero)
// }
// }
// sortear.addEventListener("click", getRandomIntInclusive)
