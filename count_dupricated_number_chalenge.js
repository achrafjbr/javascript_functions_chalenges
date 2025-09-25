

const prompt = require('prompt-sync')({ sigint: true });


function compterOccurrences(tab,value){
    let count = 0;
    for (let index = 0; index < tab.length; index++) {
            if(tab[index]==value)
                count++;
    }
    return count;
}

console.log(compterOccurrences([10, 12, 10, 500, 8, 3, 2, 10, 9],10));