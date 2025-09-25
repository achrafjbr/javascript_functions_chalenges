const prompt = require('prompt-sync')({ sigint: true });


function moyenne(tab){ 
    let incrementation =0;
    let result = 0;
    while(incrementation<tab.length){
        result += tab[incrementation];
        incrementation++;
    }
    return result/incrementation;
}

console.log(moyenne([10, 12, 500, 8, 3, 2, 9]));