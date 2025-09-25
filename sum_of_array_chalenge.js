const prompt = require('prompt-sync')({ sigint: true });


function sommeTableau(tab){
    let globalSum =0;
    for (let index = 0; index < tab.length; index++) {
         globalSum += tab[index];
    }
    return globalSum;
}

console.log(sommeTableau([10, 12, 1, 5, 8, 3, 2, 10, 9]));
