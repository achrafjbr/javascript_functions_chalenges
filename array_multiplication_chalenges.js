const prompt = require('prompt-sync')({ sigint: true });


function tableMultiplication(n){ 
    let incrementation =1;

    let newArray = [];

    while(incrementation<=10){

        let operation = n * incrementation;

        newArray.push(operation);
        
        incrementation++;
    }
    return newArray;
}

console.log( tableMultiplication(3) );