// Priscila Barbosa Barreto. 3 semestre. Ciência da Computação 
const btnIncrementar = document.getElementById('btn-incrementar')
const btnDecrementar = document.getElementById('btn-decrementar')
const contadorExibicao = document.getElementById('contador-valor')

const campoTexto = document.getElementById('campo-texto')
const numCaracteres = document.getElementById('num-caracteres')
const containerParagrafos = document.getElementById('container-paragrafos')

const tipoLista = document.getElementById('tipo-lista')
const btnAddLista = document.getElementById('btn-add-lista')
const containerListas = document.getElementById('container-listas')

const btnReset = document.getElementById('btn-reset')

let contador = 0;
btnIncrementar.addEventListener('click', () => {
    contador++;
    contadorExibicao.textContent = contador;
});

btnDecrementar.addEventListener('click', () => {
    if (contador > 0) {
        contador--
        contadorExibicao.textContent = contador;
    } else {
        alert("O contador já está em zero!")
    }
});
campoTexto.addEventListener('input', () => {
    const textoSemEspaco = campoTexto.value.replace(/\s+/g, '')
    numCaracteres.textContent = textoSemEspaco.length
});

campoTexto.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && campoTexto.value.trim() !== "") {
        const novoP = document.createElement('p')
        novoP.textContent = campoTexto.value;
        containerParagrafos.appendChild(novoP)
        campoTexto.value = ""; 
        numCaracteres.textContent = "0"
    }
})

btnAddLista.addEventListener('click', () => {
    const tag = tipoLista.value
    const novaLista = document.createElement(tag)

    for (let i = 1; i <= 3; i++) {
        const li = document.createElement('li')
        li.textContent = `Item ${i} da lista ${tag.toUpperCase()}`
        novaLista.appendChild(li)
    
    }
    containerListas.appendChild(novaLista)
})

btnReset.addEventListener('click', () => {
    contador = 0
    contadorExibicao.textContent = contador;

    containerParagrafos.innerHTML = ""
    containerListas.innerHTML = ""
    campoTexto.value = ""
    numCaracteres.textContent = "0"
})