// let arr=[10,20,80,90,5,42];
// let num=10;

// function largest(arr,num){
//     let large;
//     for(let i=0;i<arr.length;i++){
//         if(arr[i]>num){
//             large=arr[i];
//         }

//     }
//     return large;

// }

// lar=largest(arr,num);
// console.log(lar);


// let str="rahulpatil";

// function countvowels(str){
//     let count=0;
//     for(let i=0;i<str.length;i++){
//         if(str.charAt(i)=='a'|| str.charAt(i)=='e'||str.charAt(i)=='i'||str.charAt(i)=='o'||str.charAt(i)=='u'){
//             count++;
//         }
//     }

//     return count;
    
// }


let start=100;
let end=200;

function generateRandom(start ,end){
    let diff=end-start;
    return Math.floor(Math.random()*diff)+start;
}

prompt("Guess the number ")


