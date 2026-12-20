# Class 3: JavaScript Operators and Conditional Statements

This folder introduces JavaScript operators and teaches how to run different code based on conditions.

## Files

- `index.js` demonstrates assignment, arithmetic, comparison, and `if...else` statements.
- `ternary.js` demonstrates the ternary conditional operator.

## Operators

An **operator** is a symbol or keyword that performs an operation on values. Values used with operators are called **operands**.

For example, in `age + grace`, `+` is the operator and `age` and `grace` are the operands.

## Assignment Operators

An **assignment operator** assigns a value to a variable.

| Operator | Meaning | Example | Equivalent to |
| --- | --- | --- | --- |
| `=` | Assign | `age = 13` | - |
| `+=` | Add and assign | `age += grace` | `age = age + grace` |
| `-=` | Subtract and assign | `age -= grace` | `age = age - grace` |
| `*=` | Multiply and assign | `age *= grace` | `age = age * grace` |
| `/=` | Divide and assign | `age /= grace` | `age = age / grace` |
| `%=` | Remainder and assign | `age %= grace` | `age = age % grace` |
| `**=` | Exponent and assign | `age **= grace` | `age = age ** grace` |

```javascript
let age = 13;
let grace = 2;

age += grace; // age is now 15
```

Assignment operators modify the variable on the left and store the result back in that variable.

## Arithmetic Operators

**Arithmetic operators** perform mathematical calculations.

| Operator | Name | Example | Result |
| --- | --- | --- | --- |
| `+` | Addition | `age + grace` | Sum |
| `-` | Subtraction | `age - grace` | Difference |
| `*` | Multiplication | `age * grace` | Product |
| `/` | Division | `age / grace` | Quotient |
| `%` | Remainder or modulus | `age % grace` | Remainder |
| `**` | Exponentiation | `age ** grace` | Power |

```javascript
console.log(age + grace);
console.log(age - grace);
console.log(age * grace);
console.log(age / grace);
console.log(age ** grace);
console.log(age % grace);
```

### Addition

The `+` operator adds numbers:

```javascript
console.log(10 + 5); // 15
```

With strings, `+` joins text instead:

```javascript
console.log("Age: " + age);
```

### Remainder

The `%` operator gives the remainder after division:

```javascript
10 % 3 // 1
```

### Exponentiation

The `**` operator raises a number to a power:

```javascript
2 ** 3 // 8
```

## Operator Precedence

**Operator precedence** determines the order in which operations are performed.

For example:

```javascript
10 + 2 * 3 // 16, not 36
```

Multiplication happens before addition.

Use parentheses to make a calculation easier to read or to control its order:

```javascript
(10 + 2) * 3 // 36
```

## Comparison Operators

**Comparison operators** compare values and return a boolean: `true` or `false`.

| Operator | Meaning | Example |
| --- | --- | --- |
| `>` | Greater than | `age > 18` |
| `<` | Less than | `age < 18` |
| `>=` | Greater than or equal to | `age >= 18` |
| `<=` | Less than or equal to | `age <= 18` |
| `==` | Loose equality | `age == 18` |
| `===` | Strict equality | `age === 18` |
| `!=` | Loose inequality | `age != 18` |
| `!==` | Strict inequality | `age !== 18` |

```javascript
console.log(32 > 8); // true
console.log(32 == "32"); // true
console.log(32 === "32"); // false
```

### Loose Equality

`==` compares values after allowing JavaScript to perform type conversion.

```javascript
5 == "5" // true
```

### Strict Equality

`===` compares both value and type and does not perform type conversion.

```javascript
5 === "5" // false
```

Prefer `===` and `!==` for predictable comparisons.

## Conditional Statements

A **conditional statement** decides whether a block of code should run.

Conditions are expressions that evaluate to `true` or `false`.

## `if` Statement

An `if` statement runs code only when its condition is true.

```javascript
let age = 13;

if (age > 18) {
    console.log("You can drive");
}
```

The code inside `{}` is called a block.

## `if...else` Statement

An `else` block runs when the `if` condition is false.

```javascript
if (age > 18) {
    console.log("You can drive");
} else {
    console.log("You cannot drive");
}
```

Only one of these blocks runs.

## `else if` Statement

Use `else if` to check additional conditions after an `if` condition.

```javascript
if (age > 18) {
    console.log("You can drive");
} else if (age == 0) {
    console.log("Are you kidding?");
} else {
    console.log("You cannot drive");
}
```

JavaScript checks conditions from top to bottom and runs the first matching block.

The example in `index.js` changes `age` before testing it:

```javascript
let age = 13;
let grace = 2;

age += grace;
```

The value becomes `15`, so the condition `age > 18` is false and the final `else` block runs.

## Boolean Values in Conditions

Inside `if`, JavaScript converts a condition to a boolean.

```javascript
if (1) {
    // 1 is treated as truthy
}

if (0) {
    // 0 is not run
}
```

### Truthy and Falsy Values

A **truthy** value behaves like `true` in a condition. A **falsy** value behaves like `false`.

JavaScript falsy values include:

- `false`
- `0`
- `-0`
- `0n`
- `""`
- `null`
- `undefined`
- `NaN`

Values other than these falsy values are generally truthy.

## Ternary Operator

The **ternary operator** is a shortened form of an `if...else` expression.

Syntax:

```javascript
condition ? valueIfTrue : valueIfFalse;
```

The example in `ternary.js` is:

```javascript
let a = 32;
let b = 8;

let c = a > b ? (a - b) : (b - a);
```

This is equivalent to:

```javascript
let c;

if (a > b) {
    c = a - b;
} else {
    c = b - a;
}
```

Because `32 > 8` is true, `c` receives `32 - 8`, or `24`.

Use the ternary operator for short conditional values. Use `if...else` when the logic is complex or performs several actions.

## Logical Operators

Although not demonstrated in the current files, **logical operators** combine or invert conditions.

| Operator | Meaning | Example |
| --- | --- | --- |
| `&&` | Logical AND | `age > 12 && age < 18` |
| `\|\|` | Logical OR | `age < 12 || age > 60` |
| `!` | Logical NOT | `!(age > 18)` |

```javascript
if (age >= 13 && age <= 19) {
    console.log("The age is in the teenage range");
}
```

- `&&` requires every condition to be true.
- `||` requires at least one condition to be true.
- `!` reverses a boolean result.

## Practical Example

```javascript
let age = 13;
let grace = 2;

age += grace;

if (age > 18) {
    console.log("You can drive");
} else if (age == 0) {
    console.log("Are you kidding?");
} else {
    console.log("You cannot drive");
}

let result = age > 18 ? "Eligible" : "Not eligible";
```

## Practice Tasks

1. Change `age` and `grace` and predict the final `age`.
2. Print the result of `+`, `-`, `*`, `/`, `**`, and `%`.
3. Replace `>` with `>=` and test boundary values.
4. Use `===` and compare a number with a string.
5. Add an `else if` condition for ages between `13` and `18`.
6. Rewrite `ternary.js` using an `if...else` statement.
7. Rewrite an `if...else` statement using the ternary operator.
8. Combine two conditions using `&&` and `||`.
