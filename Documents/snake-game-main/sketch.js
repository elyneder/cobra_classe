let tamanho = 20;
let frameRateJogo = 5;

let cobra = new Cobra(tamanho); // Assumindo que a classe Cobra foi definida (ou está em outro arquivo)
let comida; 

function setup() {
    createCanvas(400, 400);
    comida = new Comida(tamanho); 
    
}

function draw() {
    frameRate(frameRateJogo);
    background(220);
    cobra.desenhar();
    cobra.mover();
    let posComida = comida.getPosicao(); 

    if (cobra.comer(posComida.x, posComida.y)) { 
        frameRateJogo += 2;

        comida.reposicionar(); 
    }

    if (cobra.verificarColisao()) {
        gameOver()
    }

    comida.desenhar(); 
}


function gameOver() {
    noLoop();
    fill(0);
    textSize(32); 
    textAlign(CENTER, CENTER);
    text("Game Over!", width/2, height/2);
}