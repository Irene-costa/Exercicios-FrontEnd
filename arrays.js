let series = ['The L Word', 'Game of thrones', 'Chaves', 'Lost'];
console.log('printando um index apenas:', series[1]);
console.log('printando o array inteiro', series);
console.log(series[3]);

// verificar o tamanho do array
console.log('tamanho do array:', series.length);

console.log('adicionando um index ao array', series.push('the office'));
console.log(series);



let numeros = [1,2,3,4,5,6];
console.log('array depois do map(original)', numeros);

let numeros dobrados = numeros.map(numero => {
    return numero * 2;

})
console.log('novo array depois do map(modificado)', numerosDobrados);