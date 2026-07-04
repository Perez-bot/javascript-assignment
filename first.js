let name = 'Perez'
let age = 17

let ageMessage;
if (age >= 18 ) {
    ageMessage = name + "is an adult.";
} else {
    ageMessage = name +" is a minor.";
}

document.getElementById("btn").addEventListener("click", showGreeting);
function showGreeting () {
    let result = "Hello," + name + "\n";
    result += ageMessage + "\n"

    result += "Counting:";
    for (let i=1; i<=5; i++){
        result +=i +" ";
    }
    document.getElementById("output").innerText = result
}

