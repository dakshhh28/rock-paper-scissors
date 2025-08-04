function getcomputerchoice(){
    x = Math.floor(Math.random() * 3);
    let choice;
    if (x == 0){
        choice = 'STONE';
    } else if (x == 1){
        choice = 'PAPER';
    } else {
        choice = 'SCISSOR';
    }
    return choice;
}
function playgame(){
    for (let i=0;i<5;i++){
        let Hchoice = gethumanchoice();
        let Cchoice = getcomputerchoice();
        playround(Hchoice, Cchoice);
        


    }
}

function gethumanchoice(){
    let choice = prompt("Enter your choice:");
    return choice;
}

let Hscore = 0;
let Cscore = 0;

function playround(humanchoice, computerchoice){
    if (humanchoice.toUpperCase() == computerchoice.toUpperCase()){
        alert('Its a Draw!');
    } else if (humanchoice.toUpperCase() == 'STONE' && computerchoice.toUpperCase() == 'PAPER'){
        alert("Paper beats stone. Computer got a point!");
        Cscore += 1;
    } else if (humanchoice.toUpperCase() == 'SCISSOR' && computerchoice.toUpperCase() == 'STONE'){
        alert("Stone beats scissors. Computer got a point!");
        Cscore += 1;
    } else if (humanchoice.toUpperCase() == 'PAPER' && computerchoice.toUpperCase() == 'SCISSOR'){
        alert("Scissor beats Paper. Computer got a point!");
        Cscore += 1;
    } else if (humanchoice.toUpperCase() == 'SCISSOR' && computerchoice.toUpperCase() == 'PAPER'){
        alert("Scissor beats Paper. You got a point!");
        Hscore += 1;
    } else if (humanchoice.toUpperCase() == 'STONE' && computerchoice.toUpperCase() == 'SCISSOR'){
        alert("Stone beats Scissor. You got a point!");
        Hscore += 1;
    } else if (humanchoice.toUpperCase() == 'PAPER' && computerchoice.toUpperCase() == 'STONE'){
        alert("Paper beats Stone. You got a point!");
        Hscore += 1;
    }
}


playgame()
console.log("Final Scores:")
console.log("You:"+Hscore+"\nComputer:"+Cscore)
