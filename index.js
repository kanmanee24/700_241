console.log("Hello, World");
let name1 = "jon Doe";
let age = 30;

name1 = "Faye"
const PI= 3.14; //ประกาศแบบค่าคงที่


console.log("Name",name1);
console.log("Age",age);
console.log("PI",PI);


/*
 * + คือ การบวก
 * - คือ การลบ
 * * คือ การคูณ
 * / คือ การหาร
 * % คือ การหารเอาเศษ
 */

let a = 5;
let b = 10;

let c = a + b;

let name = "John";
let surname = "Jane Smith";

console.log("name + surname:", name + " " + surname);
console.log(c)

/*
  == คือ เท่ากับ
  != ไม่เท่ากับ
  <
  >
  =
  >=
 */


console.log("ชื่อ",name1 +" " + surname);
let num1 = 30
let num2 = 20
if (num1 < num2){
    console.log("น้อยกว่า")
}else if(num1 > num2){
    console.log("มากกว่า")
}else{
    console.log("เท่ากัน")
}

let score = 85

if(score >= 90){
    console.log("Grade : A")
}else if(score >= 80){
    console.log("Grade : B")
}else if(score >= 70){
    console.log("Grade : C")
}else if(score >= 60){
    console.log("Grade : D")
}else{
    console.log("Grade = F")
}