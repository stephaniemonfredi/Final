// SCREEN ELEMENTS


const startscreen = document.querySelector("#startscreen");
const gamescreen = document.querySelector("#gamescreen");
const characterselection = document.querySelector("#characterselection");
const endingscreen = document.querySelector("#endingscreen");


// GAME ELEMENTS


const selectgirl = document.querySelector("#selectgirl");
const selectboy = document.querySelector("#selectboy");

const journeyarea = document.querySelector("#journeyarea");
const playerstats = document.querySelector("#playerstatus");
const playerimage = document.querySelector("#playerimage");

const encounter = document.querySelector("#encounter");
const ep = document.querySelector("#ep");
const choiceArea = document.querySelector("#choicearea");

const healthDisplay = document.querySelector("#health");
const goldDisplay = document.querySelector("#gold");

const endingstory = document.querySelector("#endingstory");
const endstats = document.querySelector("#endstats");


// CHARACTER DATA


const characters = [
    {
        name: "Kayleigh",
        health: 100,
        gold: 40,
        image: "images/kaeleigh.png"
    },
    {
        name: "Brandon",
        health: 100,
        gold: 40,
        image: "images/braendon.png"
    }
];


let currentPlayer = null;
let currentSceneId = "forest";

// ENCOUNTER DATA


const encounters = [
    {
        id: "forest",
        description: "You reach a fork in the enchanted forest. Which path will you take?",
        choices: [
            {
                text: "Take the left path",
                nextscene: "merchant",
                healthChange: 0,
                goldChange: 0
            },
            {
                text: "Take the right path",
                nextscene: "goblin",
                healthChange: 0,
                goldChange: 0
            }
        ]
    },

    {
        id: "merchant",
        description: "A mysterious merchant appears beside the trail. He offers you a healing potion.",
        choices: [
            {
                text: "Buy the healing potion ",
                nextscene: "dysentery",
                healthChange: -20,
                goldChange: -15
            },
            {
                text: "Thank him and keep walking",
                nextscene: "dehydration",
                healthChange: 0,
                goldChange: 0
            }
        ]
    },

    {
        id: "goblin",
        description: "A goblin jumps out from behind a tree! What will you do?",
        choices: [
            {
                text: "Fight the goblin ",
                nextscene: "dysentery",
                healthChange: -20,
                goldChange: 25
            },
            {
                text: "Run away ",
                nextscene: "dysentery",
                healthChange: -5,
                goldChange: 0
            }
        ]
    },
    {
        id: "dysentery",
        description: "Oh no you got dysentery and you lost 20 Health. You see a pond of water what do you do?",
        choices: [
            {
                text: "Drink the water",
                nextscene: "dysenterywater",
                healthChange: -20,
                goldChange: -20
            },
            {
                text: "Don't drink and move on",
                nextscene: "dehydration",
                healthChange: -20,
                goldChange: 0
            }
        ]
    },
    {
        id: "dysenterywater",
        description: "Oh no the water gave you dysentery and you lost 20 Health. Oh no you also fell into the water and lost 20 gold coins",
        choices: [
            {
                text: "Go to castle",
                nextscene: "castle",
                healthChange: 0,
                goldChange: 0
            },
            {
                text: "Drink the water again",
                nextscene: "dysenterywater",
                healthChange: -20,
                goldChange: 0
            }
        ]
    },
    {
        id: "dehydration",
        description: "Oh no because you did not drink any water you got dehydrated and got robbed by bandits they didn't take much just five coins but oh no wait they gave you dysentery. ",
        choices: [
            {
                text: "Go to castle ",
                nextscene: "castle",
                healthChange: 0,
                goldChange: 0
            },
            {
                text: "Go get dysentery again ",
                nextscene: "dysentery",
                healthChange: -10,
                goldChange: 0
            }
        ]
    },

    {
        id: "castle",
        description: "At last, you reach an ancient castle. A treasure chest sits before its gates.",
        choices: [
            {
                text: "Open the treasure chest ",
                nextscene: "ending",
                healthChange: 0,
                goldChange: 30,
                ending: true
            },
            {
                text: "Leave the treasure and finish your journey",
                nextscene: "ending",
                healthChange: 0,
                goldChange: 0,
                ending: true
            }
        ]
    }
];


function updateStats() {
    healthDisplay.textContent = `Health: ${currentPlayer.health}`;
    goldDisplay.textContent = `Gold: ${currentPlayer.gold}`;
}


function selectCharacter(index) {
    currentPlayer = { ...characters[index] };

    characterselection.style.display = "none";
    playerstats.style.display = "flex";
    journeyarea.style.display = "block";
    encounter.style.display = "block";

    playerimage.src = currentPlayer.image;
    playerimage.alt = currentPlayer.name;

    updateStats();

    showEncounter("forest");
}



function showEncounter(sceneId) {

    currentSceneId = sceneId;

    const scene = encounters.find(item => item.id === sceneId);

    if (scene) {
        ep.textContent = scene.description;

        choiceArea.innerHTML = "";

        scene.choices.forEach((option, index) => {

            const button = document.createElement("button");

            button.textContent = option.text;
            button.classList.add("choice");

            button.addEventListener("click", () => {
                handleChoice(option);
            });

            choiceArea.appendChild(button);
        });
    }
}


function handleChoice(selectedChoice) {

    currentPlayer.health += selectedChoice.healthChange;
    currentPlayer.gold += selectedChoice.goldChange;

    updateStats();


    if (currentPlayer.health <= 0) {

        showEnding(false);

    } else if (selectedChoice.ending) {

        showEnding(true);

    } else {

        showEncounter(selectedChoice.nextscene);

    }
}

// Display the ending

function showEnding(won) {

    gamescreen.style.display = "none";
    endingscreen.style.display = "block";

    if (won) {
        endingstory.textContent =
            `Congratulations ${currentPlayer.name}! You got more dysentery and I guess survived Spellbound Trail!`;
    } else {
        endingstory.textContent =
            `${currentPlayer.name} ran out of health. Your journey has ended!`;
    }

    endstats.textContent =
        `Final Health: ${currentPlayer.health} | Final Gold: ${currentPlayer.gold}`;
}


function restartGame() {

    endingscreen.style.display = "none";
    gamescreen.style.display = "block";

    characterselection.style.display = "block";
    playerstats.style.display = "none";
    journeyarea.style.display = "none";
    encounter.style.display = "none";

    currentPlayer = null;
}


document.querySelector("#done").addEventListener("click", () => {

    startscreen.style.display = "none";
    gamescreen.style.display = "block";
    playerstats.style.display = "none";

});


selectboy.addEventListener("click", () => {
    selectCharacter(1);
});

selectgirl.addEventListener("click", () => {
    selectCharacter(0);
});


document.querySelector("#restart").addEventListener("click", restartGame);
