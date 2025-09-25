const prompt = require('prompt-sync')({ sigint: true });


function inverserTableau(tab){ 
    let temp=0; 
    let left=0;
    let right = tab.length-1;
        while(left<right){
            temp = tab[left];
            tab[left] = tab[right];
            tab[right] = temp;
            left++;right--;
        }
    return tab;
}

console.log(inverserTableau([10, 12, 10, 500, 8, 3, 2, 10, 9]));