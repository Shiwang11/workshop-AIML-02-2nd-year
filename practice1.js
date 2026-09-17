class Student { 
    roll;
    name;
    marks;
static count =0;
    constructor(roll, name, marks) {
        this.roll = roll;
        this.name = name;
        this.marks = marks;
        Student.count++;
    }

display() {
    console.log("Roll: " , this.roll);
    console.log("Name: " , this.name);
    console.log("Marks: " , this.marks);
    if (this.marks >= 35) {
    console.log("Result: Pass");
}
else {
    console.log("Result: Fail");

}
} 
}


let student1 = new Student(1, "Shiwang", 80);
let student2 = new Student(2, "Tanishq", 90);
let student3 = new Student(3, "shubham", 70);
student1.display();
student2.display();
student3.display();
console.log( Student.count);
