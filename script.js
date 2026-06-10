function toggleCard(card){
    card.classList.toggle("active");
}

let score = 0;
let answered = 0;

function answer(button, correct){

    const parent = button.parentElement;

    if(parent.classList.contains("done")){
        return;
    }

    parent.classList.add("done");

    if(correct){
        button.classList.add("correct");
        score++;
    }else{
        button.classList.add("wrong");
    }

    answered++;

    document.getElementById("bar").style.width =
        (answered/3)*100 + "%";

    if(answered === 3){

        const resultado =
        document.getElementById("resultado");

        resultado.innerHTML =
        `🎉 Você acertou ${score} de 3 perguntas!`;

        if(score === 3){
            resultado.innerHTML +=
            "<br>🌱 Excelente! Você entendeu o tema.";
        }
    }
}