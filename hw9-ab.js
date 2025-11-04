// COMP 484 - HW9 Solutions
// All variables use var declarations, camelCase naming, and semicolons.

// Set 1: Advanced Syntax, Types, and Quirks

// Exercise 1: Complex Arithmetic and Standard Rules
var complexArithmeticResult = 3 + 5 * (10 / 2) - (8 - 4);
console.log(complexArithmeticResult);

// Exercise 2: Case Sensitivity Test
var projectIdentifier = "COMP484";
// ProjectIdentifier = "JS_Advanced"; // Incorrect casing: identifiers are case-sensitive; this would reference a different variable name
projectIdentifier = "JS_Advanced"; // correct reassignment
console.log(projectIdentifier);

// Exercise 3: String Quoting Challenge
var courseDescription = "The course is \"interactive\" and involves 'scripting' logic.";
console.log(courseDescription);

// Exercise 4: Escaping and Console Output
var errorMessage = 'An internal server error occurred: \"Access Denied\"';
console.log(errorMessage);

// Exercise 5: Type Coercion with Non-Plus Operators
var valueA = 10;
var valueB = "4";
var resultSubtraction = valueA - valueB;
var resultMultiplication = valueA * valueB;
console.log(resultSubtraction);
console.log(typeof resultSubtraction);
console.log(resultMultiplication);
console.log(typeof resultMultiplication);

// Set 2: Operators and Type Theory

// Exercise 6: Understanding null and undefined Types
var unassignedVar;
var explicitNull = null;
console.log(typeof unassignedVar);
console.log(typeof explicitNull);
/*
Explanation: In JavaScript, typeof null returns "object" due to a historical implementation bug
in the original language design where values were tagged and null had the object tag (0). For
backward compatibility, this behavior was never changed.
*/

// Exercise 7: Boolean Assignment and Type Identification
var isBlocking = true;
console.log(typeof isBlocking);
isBlocking = "true";
console.log(typeof isBlocking);

// Exercise 8: Invalid Variable Naming
// var 2fast = 10; // invalid: identifiers cannot start with a number
// var user name = "Alex"; // invalid: spaces are not allowed in identifiers
// var user-name = "dash"; // invalid: hyphen is not permitted in identifiers (interpreted as subtraction)

// Exercise 9: Chained Shorthand Arithmetic
var counterValue = 50;
counterValue /= 5;
counterValue -= 3;
console.log(counterValue);

// Exercise 10: Prefix vs. Postfix Unary Operators
var x = 10;
var y_post = x++;
console.log(y_post);
console.log(x);
// Reinitialize x
x = 10;
var z_pre = ++x;
console.log(z_pre);
console.log(x);
// Postfix (x++) returns the value before incrementing; prefix (++x) increments first, then returns.


// Set 3: Advanced Logic and Comparisons

// Exercise 11: Loose Equality and Coercion
var testNumber = 0;
var testBoolean = false;
if (testNumber == testBoolean) {
  console.log("0 == false using loose equality");
}
// With ==, false is coerced to 0, so 0 == false evaluates to true due to type coercion.

// Exercise 12: Strict Inequality Test
var versionA = 10.0;
var versionB = "10.0";
if (versionA !== versionB) {
  console.log("versionA and versionB are not strictly equal");
} else {
  console.log("versionA and versionB are strictly equal");
}

// Exercise 13: Logical OR and AND Combination
var isLoggedIn = true;
var isSubscriber = false;
var isTrialExpired = false;
if ((isLoggedIn && isSubscriber) || (isLoggedIn && !isTrialExpired)) {
  console.log("Access granted");
} else {
  console.log("Access denied");
}

// Exercise 14: Simulating XOR using Nested Conditionals
var conditionA = true;
var conditionB = false;
if ((conditionA || conditionB) && !(conditionA && conditionB)) {
  console.log("XOR Success");
} else {
  console.log("XOR Fail");
}

// Exercise 15: Converting IF/ELSE to Ternary Operator
var scriptLoadType = "deferred";
var loadStatus;
if (scriptLoadType === "deferred") {
  loadStatus = "Non-blocking";
} else {
  loadStatus = "Potentially Blocking";
}
console.log(loadStatus);
var loadStatusTernary = scriptLoadType === "deferred" ? "Non-blocking" : "Potentially Blocking";
console.log(loadStatusTernary);

// Set 4: Integration and Application

// Exercise 16: Commenting and Code Structure
/*
calculateRenderTime is intended to represent a routine for computing the total render
time for a page, including parsing HTML, evaluating CSS, executing JavaScript, and
potential layout/paint steps. This stub documents intent and structure only.
*/
function calculateRenderTime() {
  // Implementation would measure and return render timing metrics.
}

// Exercise 17: Date Object Formatting Challenge (MM/DD/YYYY)
var today = new Date();
var mm = today.getMonth() + 1;
var dd = today.getDate();
var yyyy = today.getFullYear();
if (mm < 10) {
  mm = "0" + mm;
}
if (dd < 10) {
  dd = "0" + dd;
}
var formattedDate = "Today is " + mm + "/" + dd + "/" + yyyy;
console.log(formattedDate);

// Exercise 18: Mixed Type Arithmetic Explanation
var val1 = 20;
var val2 = "5";
var sumResult = val1 + val2;
var diffResult = val1 - val2;
console.log(sumResult);
console.log(diffResult);
/*
Explanation: The + operator performs string concatenation if either operand is a string,
so 20 + "5" yields the string "205". Other arithmetic operators (-, *, /) coerce both operands
to numbers first, so 20 - "5" yields the number 15.
*/

// Exercise 19: Conditional based on Type Check
var dataInput = 484;
if (typeof dataInput === "number") {
  console.log("Input is numeric.");
} else {
  dataInput = true;
  console.log(typeof dataInput);
}

// Exercise 20: Simulating DOM Manipulation Timing Failure (Conceptual)
/*
If this script runs in the <head> without defer or async, it can execute before the DOM
is parsed. Querying or manipulating elements that do not yet exist may return null and
lead to errors such as "Cannot set property 'innerHTML' of null". Using defer (or placing
the script at the end of the body) ensures the DOM is ready before manipulation.
*/
var heading = document.createElement("h1");
heading.textContent = "Interactive Layer Loaded";
document.body.appendChild(heading);


