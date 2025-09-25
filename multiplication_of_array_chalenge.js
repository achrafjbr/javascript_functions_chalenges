const prompt = require('prompt-sync')({ sigint: true });


function produitTableau(tab){ 
    let incrementation =0;
    let result = 0;
    while(incrementation<tab.length){
        result += tab[incrementation]*tab[incrementation++];
        incrementation++;
    }
    return result;
}

console.log(produitTableau([10, 12, 500, 8, 3, 2, 9]));