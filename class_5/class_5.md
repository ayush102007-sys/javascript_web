# Class 5: JavaScript Functions

This folder introduces function declarations, parameters, arguments, default parameters, return values, template literals, and arrow functions.

## Files

- `index.js` demonstrates regular functions, function invocation, default parameters, return values, template literals, `undefined`, `NaN`, and arrow functions.

## What Is a Function?

A **function** is a reusable block of code that performs a specific task.

Functions help to:

- Avoid repeating code
- Divide a program into smaller tasks
- Make code easier to read and maintain
- Return calculated or processed values

## Defining a Function

A function declaration has a name, optional parameters, and a function body.

```javascript
function student(name) {
    // Function body
}
```

Parts of this function:

- `function` declares the function.
- `student` is the function name.
- `name` is a parameter.
- `{}` contains the code that runs when the function is called.

## Parameters and Arguments

A **parameter** is a variable listed in the function definition.

```javascript
function student(name) {
    console.log(name);
}
```

Here, `name` is a parameter.

An **argument** is the actual value passed to the function when it is called.

```javascript
student("Saikat");
```

Here, `"Saikat"` is an argument.

The argument is assigned to the parameter `name` before the function body executes.

## Function Invocation

**Function invocation** means calling or executing a function.

```javascript
student("Saikat");
```

A function does not execute until it is invoked.

The `student` example prints information about the supplied name:

```javascript
function student(name) {
    console.log(`Name of the student ${name}`);
    console.log(`${name} is a very good student`);
    console.log(`${name} scored well in WBJEE exam 2026`);
}

student("Saikat");
```

## Template Literals

A **template literal** is a string that uses backticks instead of quotes.

```javascript
`Name of the student ${name}`
```

Use `${expression}` inside a template literal to insert a value or expression.

This template literal:

```javascript
console.log(`Name of the student ${name}`);
```

is easier to write than concatenation:

```javascript
console.log("Name of the student " + name);
```

Template literals support:

- Variable insertion
- Expressions
- Multi-line strings
- Cleaner string formatting

## Multiple Parameters

A function can accept multiple parameters.

```javascript
function sum(a, b, c) {
    return a + b + c;
}
```

Arguments are assigned by position:

```javascript
sum(7, 4);
```

- `a` receives `7`
- `b` receives `4`
- `c` must have a default or otherwise becomes `undefined`

## Default Parameters

A **default parameter** supplies a value when no argument or only `undefined` is passed for that parameter.

```javascript
function sum(a, b, c = 3) {
    return a + b + c;
}
```

Examples:

```javascript
sum(7, 4); // c is 3
sum(3, 6); // c is 3
```

Default parameters prevent missing optional values from breaking a calculation.

In this example, `c` is placed last because JavaScript assigns arguments by position.

## Missing Arguments

If an argument is missing for a parameter without a default value, that parameter becomes `undefined`.

```javascript
sum(3);
```

- `a` receives `3`
- `b` receives `undefined`
- `c` receives `3`

The addition produces `NaN`:

```javascript
3 + undefined + 3 // NaN
```

## `undefined`

`undefined` means that a variable or parameter has not been assigned a value.

```javascript
let value;
console.log(value); // undefined
```

A missing function argument is one common source of `undefined`.

## `NaN`

**`NaN`** means “Not-a-Number.” It is the numeric result used when JavaScript cannot produce a valid numeric calculation.

```javascript
3 + undefined // NaN
```

`NaN` is a value of the `number` type.

```javascript
typeof NaN // "number"
```

One way to check for `NaN` is `Number.isNaN()`:

```javascript
Number.isNaN(NaN); // true
```

## Return Values

A function can send a value back with the `return` statement.

```javascript
function sum(a, b, c = 3) {
    return a + b + c;
}
```

Calling the function returns the calculated value:

```javascript
let result1 = sum(3, 6);
let result2 = sum(3);
```

The first call returns `12`:

```javascript
3 + 6 + 3 // 12
```

The second call returns `NaN` because `b` is `undefined`.

### Storing a Returned Value

The result can be stored in a variable:

```javascript
let result = sum(7, 4);
console.log(result);
```

Code after `return` inside the same function does not execute.

```javascript
function example() {
    return 10;
    console.log("This line never runs");
}
```

## Functions Without `return`

A function that does not use `return` returns `undefined` by default.

```javascript
function greet(name) {
    console.log(name);
}

let result = greet("Saikat");
console.log(result); // undefined
```

## Function Arguments

JavaScript passes arguments into parameters based on their order.

```javascript
function introduce(name, role) {
    console.log(name, role);
}

introduce("Ayush", "Developer");
```

- `"Ayush"` goes into `name`
- `"Developer"` goes into `role`

## Arrow Functions

An **arrow function** provides a shorter syntax for defining a function.

```javascript
const func1 = (x) => {
    console.log("I am an arrow function", x);
};
```

Calling an arrow function is the same as calling a regular function:

```javascript
func1(23);
func1(33);
func1(70);
```

### Arrow Function Syntax

```javascript
const functionName = (parameters) => {
    // Function body
};
```

### Concise Arrow Functions

An arrow function with one expression can omit `{}` and `return`.

```javascript
const add = (a, b) => a + b;
```

This is equivalent to:

```javascript
const add = (a, b) => {
    return a + b;
};
```

An arrow function with one parameter can omit parentheses:

```javascript
const double = value => value * 2;
```

## Regular Function vs. Arrow Function

| Feature | Regular function | Arrow function |
| --- | --- | --- |
| Syntax | `function name() {}` | `const name = () => {}` |
| Hoisting | Can be called before declaration | Cannot be called before initialization |
| `this` behavior | Dynamic | Lexical |
| Common use | General and reusable functions | Short callbacks and expressions |

The current example declares and calls the arrow function after its definition.

## Function Hoisting

**Hoisting** means function declarations can be used before their declaration in the source code.

```javascript
greet();

function greet() {
    console.log("Hello");
}
```

Arrow functions declared with `const` are not accessible before their assignment.

```javascript
// greet(); // Error if greet is defined later with const
const greet = () => {
    console.log("Hello");
};
```

## Practical Example

```javascript
function student(name) {
    console.log(`Name of the student ${name}`);
}

function sum(a, b, c = 3) {
    console.log(a, b, c);
    return a + b + c;
}

const func1 = (x) => {
    console.log("I am an arrow function", x);
};

student("Saikat");

let result = sum(7, 4);
console.log("The sum of the numbers is", result);

func1(23);
```

## Practice Tasks

1. Create a function that accepts a name and prints a welcome message.
2. Create a function that accepts two numbers and returns their sum.
3. Add a default value to one parameter of a function.
4. Call a function with a missing argument and identify `undefined`.
5. Use `NaN` in a calculation and check it with `Number.isNaN()`.
6. Convert a regular function into an arrow function.
7. Create an arrow function that doubles a number.
8. Create a function that uses a template literal.
