const button = document.querySelector('.button-add-taske')
const input = document.querySelector('.input-task')
const ListaCompleta = document.querySelector('.list-task')

let minhaListaDeItens = []

//Cria as tarefas apartir do input
function adicionarNovaTarefa() {
    minhaListaDeItens.push({
        tarefa:input.value,
        concluida: false
    })  

    input.value = ''
    
    mostrarTarefas()
}

//Mostra as tarefas na tela
function mostrarTarefas() {
    let novaLi = ''

    minhaListaDeItens.forEach((item, posicao) => {
        novaLi = novaLi + `

            <li class="task ${item.concluida && "done"}">
                <img src="./img/checked.png" alt="check-na-tarefa" onclick="concluirTarefa(${posicao})"/>
                <p>${item.tarefa}</p>
                <img src="/img/trash.png" alt="lixeira" onclick="deletarItem(${posicao})"/>
            </li>
            
            `
    })

    ListaCompleta.innerHTML = novaLi

    //para não perder nada mesmo após reiniciar a página.
    // JSON.stringify para transformar os objetos em strings
    localStorage.setItem('lista', JSON.stringify(minhaListaDeItens))

    
}

function concluirTarefa(posicao){
    minhaListaDeItens[posicao].concluida = !minhaListaDeItens[posicao].concluida
   
    mostrarTarefas()
}

//Deleta os itens da lista quando clicar na lixeira
function deletarItem(posicao){
    minhaListaDeItens.splice(posicao, 1)

    mostrarTarefas()    
}

//Deixa na tela os itens mesmo após recarregar a página
//JSON.parse transforma de volta as strings em objetos
function recarregarTarefas(){
    const tarefasDoLocalStorage = localStorage.getItem('lista')

    if(tarefasDoLocalStorage){
        minhaListaDeItens = JSON.parse(tarefasDoLocalStorage)
    }   
    
    mostrarTarefas()
}

recarregarTarefas()
button.addEventListener('click', adicionarNovaTarefa)