# Class 4: JavaScript Loops

This folder introduces loops, which repeat a block of code while a condition is true or for each value in a sequence.

## Files

- `for_loop.js` demonstrates the `for`, `for...in`, and `for...of` loops.
- `while_loop.js` demonstrates the `while` loop and the `do...while` loop.

## What Is a Loop?

A **loop** repeatedly executes a block of code.

Loops are useful when a task needs to be repeated, such as:

- Printing numbers from `1` to `100`
- Reading items from an array
- Reading properties from an object
- Reading characters from a string
- Running code until a condition changes

## `for` Loop

A `for` loop combines initialization, a condition, and an update in one statement.

```javascript
for (initialization; condition; update) {
    // Repeated code
}
```

Example:

```javascript
for (let i = 0; i < 100; i++) {
    console.log(i);
}
```

### `for` Loop Parts

1. **Initialization:** runs once before the loop starts.
   ```javascript
   let i = 0
   ```
2. **Condition:** checked before every iteration. The loop continues while it is true.
   ```javascript
   i < 100
   ```
3. **Update:** runs after every iteration.
   ```javascript
   i++
   ```

The result of this loop can be divided into steps:

```javascript
let i = 0; // Initialize
i < 100;   // Check
console.log(i);
i++;       // Update
```

The loop ends when `i < 100` becomes false.

### Example From the Folder

```javascript
let a = 1;

for (let i = 0; i < 100; i++) {
    console.log(a + i);
}
```

This prints values from `1` to `100`.

## Loop Iteration

An **iteration** is one complete execution of the loop body.

In this loop:

```javascript
for (let i = 0; i < 3; i++) {
    console.log(i);
}
```

- Iteration 1: `i` is `0`
- Iteration 2: `i` is `1`
- Iteration 3: `i` is `2`

After that, `i` becomes `3`, the condition `i < 3` is false, and the loop stops.

## Increment and Decrement

Increment increases a value:

```javascript
i++;
```

This is the same as:

```javascript
i = i + 1;
```

Decrement decreases a value:

```javascript
i--;
```

This is the same as:

```javascript
i = i - 1;
```

## Infinite Loops

An **infinite loop** never stops because its condition remains true.

```javascript
// Do not run this loop:
for (;;) {
    console.log("Running forever");
}
```

Avoid infinite loops unless the loop has a valid stopping mechanism. Always make sure the condition will eventually become false.

## `while` Loop

A `while` loop runs while its condition is true.

```javascript
while (condition) {
    // Repeated code
}
```

Example:

```javascript
let i = 5;

while (i < 10) {
    console.log(i);
    i++;
}
```

This prints `5`, `6`, `7`, `8`, and `9`.

### How It Works

1. JavaScript checks `i < 10`.
2. If it is true, it runs the loop body.
3. `i++` updates the value.
4. JavaScript checks the condition again.
5. The loop stops when `i < 10` becomes false.

Use a `while` loop when the number of iterations is not known in advance.

## `do...while` Loop

A `do...while` loop runs its body at least once before checking the condition.

```javascript
do {
    // Repeated code
} while (condition);
```

Example:

```javascript
let j = 10;

do {
    console.log(j);
    j++;
} while (j < 5);
```

This prints `10` one time.

Although `10 < 5` is false, the loop body runs first because `do` executes before the condition is checked.

## `while` vs `do...while`

| Loop | Condition timing | Minimum executions |
| --- | --- | --- |
| `while` | Checked before the body | Zero |
| `do...while` | Checked after the body | One |

```javascript
let value = 10;

while (value < 5) {
    console.log("while loop");
}

do {
    console.log("do...while loop");
} while (value < 5);
```

## `for...in` Loop

A `for...in` loop iterates over the enumerable property names of an object.

```javascript
const obj = {
    name: "Binay",
    job: "teacher",
    age: 32
};

for (const key in obj) {
    const element = obj[key];
    console.log(key, element);
}
```

### Output

```text
name Binay
job teacher
age 32
```

Terms in this loop:

- **`key`** is the property name.
- **`obj[key]`** retrieves the value stored under that property.
- **Property** is a key-value pair in an object.

Use bracket notation because `key` is a variable:

```javascript
obj[key]
```

Dot notation would look for a property named `"key"` instead:

```javascript
obj.key
```

`for...in` is intended for objects. For arrays, `for...of` or a regular `for` loop is usually more suitable.

## `for...of` Loop

A `for...of` loop iterates over the values of an iterable object.

```javascript
for (const ele of "India") {
    console.log(ele);
}
```

This prints:

```text
I
n
d
i
a
```

Strings are iterable, so `for...of` reads each character.

Arrays are also iterable:

```javascript
const numbers = [10, 20, 30];

for (const number of numbers) {
    console.log(number);
}
```

## `for...in` vs `for...of`

| Loop | Iterates over | Best used for |
| --- | --- | --- |
| `for...in` | Property names or keys | Objects |
| `for...of` | Values | Arrays, strings, maps, sets, and other iterables |

```javascript
const person = { name: "Binay", age: 32 };

for (const key in person) {
    console.log(key);
}

const colors = ["red", "green", "blue"];

for (const color of colors) {
    console.log(color);
}
```

## `break`

The `break` statement stops a loop immediately.

```javascript
for (let i = 0; i < 10; i++) {
    if (i === 5) {
        break;
    }

    console.log(i);
}
```

This prints `0` through `4`.

## `continue`

The `continue` statement skips the rest of the current iteration and starts the next one.

```javascript
for (let i = 0; i < 5; i++) {
    if (i === 2) {
        continue;
    }

    console.log(i);
}
```

This prints `0`, `1`, `3`, and `4`.

## Choosing the Right Loop

| Situation | Recommended loop |
| --- | --- |
| Known number of iterations | `for` |
| Repeat while a condition is true | `while` |
| Execute at least once | `do...while` |
| Read object property names | `for...in` |
| Read array or string values | `for...of` |

## Practice Tasks

1. Use a `for` loop to print numbers from `1` to `20`.
2. Use a `while` loop to print even numbers from `2` to `20`.
3. Create a `do...while` loop that runs once even when the condition is false.
4. Print every property and value of an object using `for...in`.
5. Print every character of `"JavaScript"` using `for...of`.
6. Use `break` to stop a loop when `i === 7`.
7. Use `continue` to skip even numbers.
8. Convert a `while` loop into a `for` loop.
