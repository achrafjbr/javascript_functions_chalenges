const prompt = require('prompt-sync')({ sigint: true });


function doubler(tab){ 
    let incrementation =0;
    let result = 0;
    let newArray = [];
    while(incrementation<tab.length){
        result += tab[incrementation]*2;
        newArray.push(result);
        incrementation++;
    }
    return newArray;
}

console.log(doubler([10, 12, 500, 8, 3, 2, 9]));