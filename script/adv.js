let btnAdvinhar = document.querySelector('main .container > input.btn') // onde clica para mandar o palpite
let pContent = document.querySelector('#content') //onde vai o resultado
let logPalpite = document.querySelector("#ipalpi")
let valorSorte = Math.floor(Math.random() * 51)
let cont = 1

btnAdvinhar.addEventListener('click', palpitar) // criar evento clique

function palpitar() {
    let inputSorte = document.querySelector('#isorte') // onde pega o palpite 
    let sorte = inputSorte.value
    if (cont <= 10) {
        if (sorte.length == 0) {
            pContent.innerHTML = 'Então... qual é seu palpite? Não sei ler mentes...'
        } else {
            if (sorte <= 100 && sorte >= 0) {
                if (inputSorte.value > valorSorte) {
                    pContent.innerHTML = 'Hm... Sua sorte está oscilando, seu palpite é <i style="color: skyblue">alto demais</i>'
                    cont++
                    logPalpite.innerHTML = 11 - cont
                } else if (inputSorte.value < valorSorte) {
                    pContent.innerHTML = 'Oh não! Sua sorte está descendo, seu palpite é <i style="color: red">baixo demais</i>'
                    cont++
                    logPalpite.innerHTML = 11 - cont
                } else {
                    pContent.innerHTML = `Oh? Que sorte! <i style="color: green">Você acertou em ${cont} palpites</i>`
                    cont++
                    logPalpite.innerHTML = 11 - cont
                }
            } else {
                pContent.innerHTML = 'Olhe minha placa! só trabalho com números de 0 a 50...'
            }
        }
    } else {
        pContent.innerHTML = 'Só podemos tentar 10 vezes <i>Recarregue a página</i>'
    }    
}