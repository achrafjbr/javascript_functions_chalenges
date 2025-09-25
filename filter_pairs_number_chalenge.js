const prompt = require('prompt-sync')({ sigint: true });


function filtrerPairs(tab){ 
    let incrementation =0;
    let newArray = [];
    while(incrementation<tab.length){
        let current =tab[incrementation];
        if(current%2==0){
            newArray.push(current);
        }
        incrementation++;
    }
    return newArray;
}

console.log(filtrerPairs([10, 12, 500, 8, 3, 2, 9]));