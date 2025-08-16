import * as readline from "readline";
import { randomInt } from "crypto";

type Choice = "pierre" | "feuille" | "ciseaux";

const choices: Choice[] = ["pierre", "feuille", "ciseaux"];
let score: number = 0;
let turn: number = 0;

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

function getComputerChoice(): Choice {
    const index = randomInt(0, choices.length); // 0 inclus, choices.length exclu
    const computerChoice: Choice = choices[index]!;
    return computerChoice;
}

function determineWinner(player: Choice, computer: Choice): number {
    turn++
    if (player === computer) return 0; // égalité

    if (
        (player === "pierre" && computer === "ciseaux") ||
        (player === "feuille" && computer === "pierre") ||
        (player === "ciseaux" && computer === "feuille")
    ) {
        return 1; // joueur gagne
    }
    return -1; // ordinateur gagne
}

function game() {
    rl.question("Ton choix (pierre/feuille/ciseaux) ? ", (answer: string) => {
        const playerChoice = answer.toLowerCase().trim() as Choice;

        if (!choices.includes(playerChoice)) {
            console.log("Choix invalide !");
            return game();
        }

        const computerChoice = getComputerChoice();
        console.log(`Ordi a choisi : ${computerChoice}`);

        const result = determineWinner(playerChoice, computerChoice);
        if (result === 1) score++;
        else if (result === -1) score--;

        console.log(`Score actuel : ${score}\n`);

        if (score >= 3) { // IT'S NOT OVER UNTIL I WIN !
            console.log("Bravo, tu as gagné au tour " + turn + " !");
            rl.close();
            return;
        } else {
            game(); // relance la manche
        }
    });
}

game();
