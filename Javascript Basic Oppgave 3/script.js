const cities = ["New York", "London", "Paris", "Berlin", "Copenhagen", "Rome"];

const people = [
  {
    name: "Thomas",
    male: true,
    age: 23,
    hobbies: ["cycling", "football", "pool"]
  },
  {
    name: "Susan",
    male: false,
    age: 26,
    hobbies: ["jogging", "travelling", "dancing"]
  },
  {
    name: "Monica",
    male: false,
    age: 21,
    hobbies: ["skateboarding", "guitar", "concerts"]
  },
  {
    name: "Avery",
    male: true,
    age: 28,
    hobbies: ["writing", "games", "memes"]
  },
  {
    name: "Phillip",
    male: true,
    age: 24,
    hobbies: ["boxing", "wrestling", "mma"]
  },
  {
    name: "Otto",
    male: true,
    age: 36,
    hobbies: ["movies", "cinema", "music"]
  },
  {
    name: "Annabelle",
    male: false,
    age: 30,
    hobbies: ["makeup", "fashion", "shopping"]
  },
  {
    name: "Cathy",
    male: false,
    age: 18,
    hobbies: ["design", "drawing", "css"]
  }
];

let combinedAge = 0;

// Loop through each person in the people array
for (let i = 0; i < people.length; i++) {
    let person = people[i];

    if (person.name === "Otto") {
        continue;
    }

    let randomIndex = Math.floor(Math.random() * cities.length);
    person.city = cities[randomIndex];

    if (person.male) {
        person.title = "Mr.";
    } else {
        person.title = "Ms.";
    }

    person.age += 2;
    person.hobbies.unshift("coding");

    combinedAge += person.age;
}

let averageAge = combinedAge / (people.length - 1);

console.log(people);
console.log("Combined age:", combinedAge);
console.log("Average age:", averageAge);


//Skive 2 spørgsmål: Hvad er den gennemsnitlige alder for alle personer i arrayet? Og hvad er den samlede alder for alle personer i arrayet?

function diceRoller(times) {

    let results = [];

    for (let i = 0; i < times; i++) {

        let randomNumber = Math.floor(Math.random() * 6) + 1;
        results.push(randomNumber);
    }

    return results;
}

console.log(diceRoller(10));

//Skive 3 spørgsmål: Lav en funktion der simulerer et terningekast et givent antal gange, og returnerer resultaterne i et array.
function cleanText(words) {
    let cleanedWords = [];
    for (let word of words) {
        let trimmed = word.trim();
        let lowercased = trimmed.toLowerCase();
        cleanedWords.push(lowercased);
    }
    return cleanedWords;
}
console.log(
  cleanText([" thIS", "teXt  ", " nEeds ", "to", "BE", "cleANED   ", " Up"])
);
//Skive 4 spørgsmål: Lav en funktion der tager et array af tekststrenge, fjerner unødvendige mellemrum og konverterer dem til små bogstaver. Returner det rensede array.

function doubleSwap(string, charA, charB) {

    let result = "";

    for (let i = 0; i < string.length; i++) {

        let currentChar = string[i];

        if (currentChar === charA) {
            result += charB;
        } else if (currentChar === charB) {
            result += charA;
        } else {
            result += currentChar;
        }
    }

    return result;
}





//Extra oppgave: Skriv en funktion som tar en tekststreng som input og sjekker om den inneholder ordet "HELLO" på forskjellige språk (f.eks. "hello", "ciao", "salut", "hallo", "hola", "czesc"). Returner en melding som indikerer hvilket språk HELLO ble oppdaget på, eller at ingen HELLO ble oppdaget.
function helloChecker(string) {

    string = string.toLowerCase();

    let helloWords = {
        hello: "engelsk",
        ciao: "italiensk",
        salut: "fransk",
        hallo: "tysk",
        hola: "spansk",
        czesc: "polsk"
    };

    let words = string.split(" ");

    for (let word of words) {

        word = word.replace(/[^a-z]/g, "");

        if (helloWords[word]) {
            return "HELLO oppdaget på " + helloWords[word] + ".";
        }
    }

    return "Ingen HELLO oppdaget.";
}

console.log(helloChecker("Hello, how are you today?"));
console.log(helloChecker("Good afternoon gentlemen!"));

