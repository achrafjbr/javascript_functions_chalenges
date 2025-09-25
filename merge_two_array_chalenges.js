const prompt = require('prompt-sync')({ sigint: true });


function doubler(tab_1,tab_2){ 
    let incrementation =0;
    let newArray = [];
   // Here we need to use the merge algorithms to merge two array, but as you see bellow
   // i'll just use two array with the same length, but the code will   araise an error 
   // if one of array long than the other.
   while(incrementation<tab_1.length){
    newArray.push(tab_1[incrementation],tab_2[incrementation]);
    incrementation++;
   }
   return newArray;

}

console.log(doubler([10, 12, 500, 8, 3, 2, 9], [4, 1, 20, 38, 34, 35, 94], ));