// Student Details

const name= 'Harshitha';
let age= 20;
let marks= 80;

console.log('Student: ', name);
console.log("Age: ", age); 


// Check grade
if (marks> 90){
    console.log("Grade-A");
}
else if (marks >= 75){
    console.log("Grade-B");
}
else if (marks >= 50){
    console.log("Grade-C");
}
else{
    console.log("Grade-D");
}


let i= 1;
while (i <= 10){
    console.log(i);
    i++;
}


for (let i=1; i<=10; i++){
    console.log("5 x " + i + " = " + (5 * i));
}