console.log("Exercicio 1");


const numerosOriginais = [1, 5, 10, 15, 20]
const numerosMultiplicados = numerosOriginais.map(num => num * 3)
console.log("Números Originais:", numerosOriginais)
console.log("Números Multiplicados por 3:", numerosMultiplicados)

console.log("Exercicio 2")
const produtos = [
    {id: 1, nome: "camiseta", preco: 50}, 
    {id: 2, nome: "calca", preco: 120},
    {id: 3, nome: "Tênis", preco: 200},
    {id: 4, nome: "Boné", preco: 30}
]

console.log("Produtos: ", produtos)
const produtosCaros = produtos.filter(produto => produto.preco > 100)
console.log("Produtos caros: ", produtosCaros)

const produtoEspecifico = produtos.find(produto => produto.id === 3)
console.log("Produto Encontrado: ", produtoEspecifico)


console.log("Exercicio 3")
const carrinho = []
console.log("Carrinho vazio: ", carrinho)
carrinho.push({id: 1, nome: "camiseta", preco: 50})
carrinho.push({id: 4, nome: "Boné", preco: 30})
carrinho.push({id: 3, nome: "Tênis", preco: 200})
console.log("Carrinho:", carrinho)

const quadrado = document.getElementById("quadrado")
const botaoCor = document.getElementById("botao-cor")
botaoCor.addEventListener('click', () => {
    quadrado.style.backgroundColor = 'yellow'
})