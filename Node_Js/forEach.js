let students = ["Mg Mg", "Aung Aung", "Su Su"];

for (let i = 0; i < students.length; i++) {
  console.log(students[i]);
}

//for of array
for (let i of students) {
  console.log(i);
}

//for in for index
for (let i in students) {
  console.log(i);
}

for (let i = 0; i < students.length; i++) {
  let index = i;
  console.log("Student" + ++index + "is " + students[i]);
}

students.forEach(function (data) {
  console.log(data);
});
