const prompt = require('prompt-sync')({ sigint: true });


function motsLongs(tabMots, longueur){ 
    let incrementation =0;
    let newArray = [];
    while(incrementation<tabMots.length){
        let current = tabMots[incrementation];
        if(current.length >= longueur){
            newArray.push(current);
        }
        incrementation++;
    }
    return newArray;
}

console.log(motsLongs(['Achraf','Jack','Yassmin','Karim','Ibrahim'], 5));