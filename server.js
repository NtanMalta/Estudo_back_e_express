const express = require('express');
/*serve para importar a biblioteca express para dentro do projeto*/
const bodyParser = require('body-parser')
/**serve para importa a bibliote body-parse para dentro do projeto */
const app = express()
/*serve para criar a aplicação em si (o servidor) a variavel app será usado para configurar todas as regras do seu site*/
app.use(bodyParser.urlencoded({extended: true}))
/**Cria um middleware para analisar tudo que chegar para o back
 * tudo que chegar do back, o bodyparser vai analisar
 * O extended usa uma biblioteca extena qs, que permite codifidar e decodificar
 * objetos complexos
*/


const port = 3000
/**define em qual porta da rede o servidor vai rodar */

app.get('/', (req,res) =>{
    /**(o app get diz que estamos lidando com uma requisição do tipo 
     * GET onde é o metodo padrao de digitar no site)
     * (o '/' representa a URL raiz, pagina inicial, é o root da aplicação)
     * (o req e res são dois parametros do express, o req de requeste contem tudo o que o visitando te enviou
     * res de response é o objeto que usa para devolver algo ao visitante)
    */
    res.sendFile(__dirname + '/index.html')
    //console.log(__dirname) e ele responde com o caminho
    //e fazendo dessa forma com o res.sendfile(__dirname + '/index.html') ele colocar o arquvio html no fim do caminho
    //C:\Users\natan\Documents\servidor-express\server.js/index.html
    /**O __dirname é uma variavel especial que guarda o caminho absoluto
     * da pasta onde está o arquivo que está rodando no momento
     * mesmo que a aplicação seja realocada / evitar o 404
     */
    /**o send é um metodo de envio  */
})

app.post('/', (req,res) =>{
    /**Metodo post para envio de dados/Dar uma reposta */
    //res.send("Dados recebidos com sucesso")
    // tudo do cliente vem em forma de string 

    let num1 = Number(req.body.numero1);
    let num2 = Number(req.body.numero2);

    if (Number.isNaN(num1) || Number.isNaN(num2)) {
        res.send("erro no index.html")
    } else {
        let result = num1 + num2;
        res.send("O resultado da soma e " + result)
    }
   
    

    //console.log(req.body)
    /**mostrar o corpo da requisição */
})

app.get('/bmiCalculador', (req,res) =>{
/**sempre um get vai ser para requisitar algo */
    res.sendFile(__dirname + '/bmiCalculador.html')
})

app.post('/bmiCalculador', (req,res) =>{
    

    let Peso = parseFloat(req.body.peso)
    let Altura = parseFloat(req.body.altura)

    let imc = Peso/(Altura * Altura)

    res.send("Seu imc é de  " + imc.toFixed(2))
})



app.listen(port, () =>{
    /**O listen diz para a sua aplicação app ficar prestando atenção
     * continuamente na porta 3000
     */
    console.log("Servidor rodando na porta 3000")
    /**serve para imprimi uma mensagen no terminal */
})

/**foi instalado o nodemon, serve para cada modificação
 * não necessida derrubar o server pois ele faz isso automaticamente
 * Foi instalado o npm body-parser que serve para analisar o corpo do codigo em node.js
 * atraves de middleware  que serve para intercepta requisições e repostas HTTP no meio do caminho
 * para executar tarefas como autenticação e tratamentos de erros / converte dados brutos recebidos do cliente
 * formato JSON
 * foi instalado tambem o express é um framework para Node.js rápido, 
 * minimalista e flexível. Ele serve para criar servidores web, 
 * sites e APIs de forma simples, organizada e com poucas linhas de código, 
 * evitando que você precise escrever tudo do zero usando apenas os recursos nativos do Node.js
 */