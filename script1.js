// Student details
var name = "Aarav";
var m1 = 85;
var m2 = 78;
var m3 = 92;

// Total and percentage
var total = m1 + m2 + m3;
var percentage = total / 3;

console.log("Name: " + name);
console.log("Total: " + total);
console.log("Percentage: " + percentage);
alert("Name: " + name + "\nTotal: " + total + "\nPercentage: " + percentage);

// Grade
if (percentage >= 75) {
  console.log("Grade: A");
  alert("Grade: A");
} else if (percentage >= 60) {
  console.log("Grade: B");
  alert("Grade: B");
} else if (percentage >= 40) {
  console.log("Grade: C");
  alert("Grade: C");
} else {
  console.log("Grade: Fail");
  alert("Grade: Fail");
}

// Scholarship
if (percentage > 80 && m1 > 60 && m2 > 60 && m3 > 60) {
  console.log("Eligible for scholarship");
  alert("Eligible for scholarship");
}

// Even numbers from 1 to 20 and their sum
var sum = 0;
for (var i = 1; i <= 20; i++) {
  if (i % 2 == 0) {
    console.log(i);
    sum = sum + i;
  }
}
console.log("Sum of even numbers: " + sum);
alert("Sum of even numbers: " + sum);