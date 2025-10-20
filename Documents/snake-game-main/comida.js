class Comida {
     
    constructor(tamanho) {
        this.tamanho = tamanho;
        this.posicao = this.gerarPosicaoAleatoria();
    }

     
    gerarPosicaoAleatoria() {
       
        let cols = floor(width / this.tamanho);
        let rows = floor(height / this.tamanho);

       
        let x = floor(random(cols)) * this.tamanho;
        let y = floor(random(rows)) * this.tamanho;
        
        return { x: x, y: y };
    }
    
     
    reposicionar() {
        this.posicao = this.gerarPosicaoAleatoria();
    }

     
    desenhar() {
        fill(255, 0, 0); // Cor vermelha para a comida
        rect(this.posicao.x, this.posicao.y, this.tamanho, this.tamanho);
    }
    
     
    getPosicao() {
        return this.posicao;
    }
}