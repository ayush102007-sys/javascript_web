# Class 2: JavaScript Variables and Data Types

This folder introduces variables, variable declarations, scope, primitive data types, the `typeof` operator, and objects.

## Files

- `var.js` demonstrates `var`, reassignment, identifier names, `const`, and `typeof`.
- `let.js` demonstrates `let` and block scope.
- `datatype.js` demonstrates common primitive values, `typeof`, and object properties.
- `index.html` provides the webpage structure. It currently points to `script.js`, which is not present in this folder.

## JavaScript Variables

A **variable** is a named reference used to store and work with a value.

```javascript
var a = 5;
let name = "Ayush";
const age = 25;
```

JavaScript has three variable declarations:

| Keyword | Reassignment allowed | Redeclaration allowed | Scope |
| --- | --- | --- | --- |
| `var` | Yes | Yes in the same scope | Function or global |
| `let` | Yes | No in the same scope | Block |
| `const` | No | No in the same scope | Block |

### `var`

`var` declares a function-scoped or globally scoped variable. It can be reassigned and redeclared.

```javascript
var a = 5;
a = a + 1;

var a = 10;
```

`var` is older JavaScript syntax. `let` and `const` are generally preferred because their behavior is clearer and easier to control.

### `let`

`let` declares a block-scoped variable. A block is a section of code surrounded by `{}`.

```javascript
let a = 6;

{
    let a = 8;
    console.log(a); // 8
}

console.log(a); // 6
```

The inner `a` and outer `a` are separate variables because they exist in different scopes.

### `const`

`const` declares a variable that cannot be reassigned.

```javascript
const a1 = 50;
// a1 = a1 + 1; // Error
```

`const` also has block scope. It does not make an object's contents immutable:

```javascript
const user = { name: "Ayush" };
user.name = "Rahul"; // Allowed
// user = {}; // Error
```

Use `const` by default. Use `let` when reassignment is necessary. Use `var` mainly when maintaining older code.

## Variable Names

Variable names are called **identifiers**.

Valid examples:

```javascript
let age;
let firstName;
let _x;
let $value;
```

Rules:

- Names may contain letters, digits, `_`, and `$`.
- A name cannot begin with a digit.
- Names cannot contain spaces or hyphens.
- Names cannot be JavaScript reserved words.
- JavaScript names are case-sensitive: `age` and `Age` are different variables.

JavaScript convention is to use **camelCase**, as in `firstName` or `accountBalance`.

Invalid example:

```javascript
// let 55a = 34;
```

## Scope

**Scope** determines where a variable can be accessed.

- **Global scope:** accessible throughout the program.
- **Function scope:** created by a function and accessible inside that function.
- **Block scope:** created by `{}` and accessible inside that block.

`let` and `const` are block-scoped. `var` ignores block scope and is function-scoped.

## Reassignment and Redeclaration

**Assignment** gives or updates a variable's value:

```javascript
let count = 5;
count = count + 1;
```

**Redeclaration** declares the same name again. It is allowed for `var` in the same scope, but not for `let` or `const` in the same scope:

```javascript
var total = 5;
var total = 8;

let score = 10;
// let score = 20; // Error
```

## JavaScript Data Types

JavaScript values belong to a data type.

### Primitive Data Types

Primitive values are the basic, non-object values.

| Type | Meaning | Example |
| --- | --- | --- |
| `string` | Text | `"Ayush"` |
| `number` | Integer or decimal | `25`, `3.14` |
| `boolean` | Logical true or false | `true`, `false` |
| `undefined` | A declared variable that has not been assigned a value | `let value;` |
| `null` | An intentional absence of a value | `null` |
| `bigint` | An arbitrarily large integer | `9007199254740991n` |
| `symbol` | A unique and immutable identifier | `Symbol("id")` |

The examples in this folder use string, number, boolean, undefined, and null values.

```javascript
let a = "Ayush"; // string
let b = 25; // number
let c = 3.14; // number
const d = false; // boolean
let e; // undefined
let f = null; // null
```

### String

A **string** represents text and can be written with single or double quotes.

```javascript
let name = "Ayush";
```

### Number

JavaScript uses the `number` type for both whole numbers and decimal numbers.

```javascript
let age = 25;
let price = 3.14;
```

### Boolean

A **boolean** has exactly two values: `true` or `false`.

```javascript
const isActive = true;
```

### Undefined

`undefined` means a variable exists but has not received a value.

```javascript
let value;
console.log(value); // undefined
```

### Null

`null` is an assignment that represents no value or no object.

```javascript
let result = null;
```

`null` and `undefined` are different, although both indicate missing values.

## `typeof` Operator

The **`typeof` operator** returns a string describing a value's data type.

```javascript
console.log(typeof "Ayush"); // "string"
console.log(typeof 25); // "number"
console.log(typeof false); // "boolean"
console.log(typeof undefined); // "undefined"
console.log(typeof null); // "object"
```

The result `typeof null === "object"` is an old JavaScript language quirk. In modern JavaScript, `null` is a primitive value, not an object.

## Objects

An **object** is a collection of named key-value pairs called properties.

```javascript
let obj = {
    name: "Ayush",
    "job role": "Full Stack Developer"
};
```

Property names with spaces must use quoted keys.

### Reading Properties

Use dot notation for ordinary property names:

```javascript
console.log(obj.name);
```

Use bracket notation for dynamic names or names containing spaces:

```javascript
console.log(obj["job role"]);
```

### Adding and Updating Properties

Adding a property is as simple as assigning to a new property name:

```javascript
obj.salary = "₹200000";
```

Reassigning an existing property updates its value:

```javascript
obj.salary = "₹500000";
```

## Console Output

`console.log()` prints values to the browser developer console.

```javascript
console.log(a, b, c);
```

Multiple values can be displayed in one call, separated by spaces in the console.

## Practical Differences

```javascript
var language = "JavaScript";
language = "JS";

let count = 1;
count = count + 1;

const year = 2026;
// year = 2027; // Invalid
```

### Recommended Practice

- Use `const` for values that should not be reassigned.
- Use `let` for values that must change.
- Avoid `var` in new code.
- Use meaningful, camelCase variable names.
- Initialize variables when their value is known.
- Use `null` only when the absence of a value is intentional.

## Practice Tasks

1. Create variables for your name, age, and student status.
2. Print each value and its `typeof`.
3. Try changing a `const` variable and record the resulting error.
4. Compare `let` variables inside and outside a block.
5. Add new properties to an object.
6. Update an existing object property.
7. Compare `null`, `undefined`, and `0` using `console.log()`.
8. Fix `index.html` to load an existing JavaScript file, such as `datatype.js`, when testing it in a browser.
