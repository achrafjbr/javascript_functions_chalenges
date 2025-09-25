

const prompt = require('prompt-sync')({ sigint: true });


function maxTableau(tab){
    let max = tab[0];
    for (let index = 0; index < tab.length; index++) {
            if(tab[index]>max)
                max = tab[index];
    }
    return max;
}

console.log(maxTableau([10, 12, 1, 500, 8, 3, 2, 10, 9]));