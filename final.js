/** Problem -01 ( Divide the Asset ) */
var area = 800;
//write your code here
var willGetLand = area / 2;
console.log(willGetLand);

/** Problem -02 ( Cycle or Laptop ) */
var money = 45000;
//write your code here
if (money >= 25000) {
    console.log('Laptop');
}else if (money >= 10000) {
    console.log('Cycle');
}else {
    console.log('Chocolate');
}

/** Problem -03 ( Medicine Planner ) */
var lastDay = 6;
//write your code here
for(var i = 1; i <= lastDay; i++) {
    if (i % 3 === 0) {
        console.log(i, '- medicine');
    }
    else {
        console.log(i, '- rest');
    }
}

/** Problem 04 - (Delete / Store) */
var fileName= "pdfData.xpdf";
//write your code here
if (fileName.endsWith('.pdf') || fileName.endsWith('.docx') || fileName.startsWith('#')) {
    console.log('Store');
}
else {
    console.log('Delete');
}

/** Problem 05 - ( PH Email Generator )  */
var student= { name: "MahadiBhai", roll: 96, department: "cse" };
//write your code here
var name = student.name.toLowerCase();
var roll = student.roll;
var department = student.department.toLowerCase();
console.log(`${name}${roll}.${department}@ph.ac.bd`);
