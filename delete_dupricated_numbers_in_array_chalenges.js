const prompt = require('prompt-sync')({ sigint: true });


function supprimerDoublons(tab){ 
    let incrementation =0;
    let newArray = [];
    while(incrementation<tab.length){
        let current = tab[incrementation];
        if(newArray.includes(current)){

        }else{newArray.push(current);}

        incrementation++;
    }
    return newArray;
}

console.log(supprimerDoublons([10, 12, 8, 3, 2, 10, 12]));