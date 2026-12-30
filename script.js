// Student Details

const students=[
    {
        name: 'Harshitha',
        marks: 90
    },

    {
        name: 'Rahul',
        marks: 87
    },

    {
        name: 'Priya',
        marks: 45
    },

    {
        name: 'Arun',
        marks: 85
    }
]; 


// Function to calcuate marks

const grade= (marks) => {
    if (marks >= 90){
        return 'Grade-A';
    }
    else if (marks>= 75){
        return 'Grade-B';
    }
    else if (marks >= 50){
        return 'Grade-C';
    }
    else{
        return 'Fail';
    }
};


// Display details

const display= () => {
    students.forEach(stu => {
        console.log(  `Name: ${stu.name}, Marks: ${stu.marks}, Grade: ${grade(stu.marks)}`);
    });
};


//Average Marks

const avg= () => {
    const total= students.reduce(
        (sum, stu)=> sum + stu.marks,0

    );
    return total/ students.length;
};


//Display final results
display();

console.log("Average Marks: ", avg());


//Students who scored above 75

const topper= students.filter(stu => stu.marks >= 75);

console.log("Topper of the class: ", topper);


let i= 1;
while (i <= 10){
    console.log(i);
    i++;
}


for (let i=1; i<=10; i++){
    console.log("5 x " + i + " = " + (5 * i));
}