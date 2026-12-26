# Class 6: JavaScript Strings

This folder introduces string syntax, indexing, length, template literals, escape sequences, and commonly used string methods.

## Files

- `index.js` demonstrates string indexing, `length`, template literals, interpolation, escaping characters, and JavaScript's forgiving behavior.
- `str_prop.js` demonstrates casing, slicing, replacement, concatenation, trimming, character access, searching, and prefix/suffix checks.
- `tempCodeRunnerFile.js` contains a small temporary output example that prints `ha`.

## What Is a String?

A **string** represents text. Strings can be written with single quotes, double quotes, or backticks.

```javascript
let name = "Binay";
let message = 'Welcome';
let greeting = `Hello`;
```

JavaScript strings are sequences of characters. A character can be a letter, number, symbol, space, emoji, or other text character.

## String Indexing

Every character in a string has a numeric position called an **index**.

Indexes start at `0`.

```javascript
let a = "Hello";

console.log(a[0]); // H
console.log(a[1]); // e
console.log(a[2]); // l
console.log(a[3]); // l
console.log(a[4]); // o
console.log(a[5]); // undefined
```

An index outside the available character positions returns `undefined`.

The first character is at index `0`, and the last character is at index `length - 1`.

## String Length

The `length` property returns the number of characters in a string.

```javascript
let a = "Hello";
console.log(a.length); // 5
```

`length` is a property, not a method, so it is used without parentheses:

```javascript
a.length
```

not:

```javascript
a.length()
```

## Template Literals

A **template literal** uses backticks instead of single or double quotes.

```javascript
let myName = "Binay";
let herName = "Ipsita";

console.log(`My name is ${myName} & her name is ${herName}`);
```

The `${...}` syntax is called **string interpolation**. It inserts the value of a variable or expression inside the string.

```javascript
let age = 20;
console.log(`Age: ${age}`);
console.log(`Next year: ${age + 1}`);
```

Template literals are useful for readable, dynamic text.

## Escape Sequences

An **escape sequence** begins with a backslash (`\`) and represents a special character in a string.

```javascript
console.log("Adam D\'Angelo");
```

This prints `Adam D'Angelo`.

Common escape sequences include:

| Escape sequence | Meaning |
| --- | --- |
| `\'` | Single quote |
| `\"` | Double quote |
| `\\` | Backslash |
| `\n` | New line |
| `\t` | Tab |

Example:

```javascript
console.log("First line\nSecond line");
```

The comment in `index.js` uses `/n`, but the correct JavaScript new-line escape sequence is `\n`.

## JavaScript Forgiving Behavior

JavaScript is often described as forgiving because it may not stop immediately for some runtime mistakes and often returns values such as `undefined`.

For example:

```javascript
let a = "Hello";
console.log(a[5]); // undefined
```

Forgiving behavior does not mean invalid code should be ignored. Developers should validate inputs and use clear, valid code.

## String Immutability

Strings are **immutable**, meaning the original string cannot be changed in place.

```javascript
let country = "Bharat";

let uppercase = country.toUpperCase();
console.log(uppercase); // BHARAT
console.log(country); // Bharat
```

Methods such as `toUpperCase()` return a new string. They do not modify `country`.

## Changing String Casing

### `toUpperCase()`

Converts all letters to uppercase.

```javascript
"Bharat".toUpperCase(); // "BHARAT"
```

### `toLowerCase()`

Converts all letters to lowercase.

```javascript
"Bharat".toLowerCase(); // "bharat"
```

## Slicing Strings

The `slice(startIndex, endIndex)` method returns a section of a string.

- `startIndex` is included.
- `endIndex` is excluded.

```javascript
let country = "Bharat";

console.log(country.slice(1, 4)); // "har"
console.log(country.slice(1)); // "harat"
```

With one argument, slicing starts at that index and continues to the end of the string.

Negative indexes count backward from the end:

```javascript
"Bharat".slice(-3); // "rat"
```

## Replacing Text

The `replace(searchValue, replacement)` method replaces the first matching text.

```javascript
let country = "Bharat";

console.log(country.replace("Bh", "47")); // "47arat"
```

It returns a new string and does not change the original string.

## Concatenating Strings

**Concatenation** joins strings together.

The `concat()` method combines a string with one or more strings:

```javascript
let s = "My";

console.log(s.concat(" name")); // "My name"
console.log(s.concat("India", " is great")); // "MyIndia is great"
```

The folder example:

```javascript
let s = "My";
let country = "Bharat";

console.log(s.concat(country)); // "MyBharat"
console.log(s.concat(country, " is great")); // "MyBharat is great"
```

Strings can also be joined with `+` or template literals.

## Trimming Whitespace

The `trim()` method removes whitespace from the beginning and end of a string.

```javascript
let s1 = " Hello ";

console.log(s1.trim()); // "Hello"
console.log(s1); // " Hello "
```

It does not remove whitespace from inside the string.

Related methods include:

- `trimStart()` removes whitespace from the start.
- `trimEnd()` removes whitespace from the end.

## Accessing a Character

The `charAt(index)` method returns the character at the specified index.

```javascript
let s = "My";
console.log(s.charAt(0)); // "M"
```

`charAt()` and bracket indexing can both access characters.

An important difference is:

```javascript
"My".charAt(5); // ""
"My"[5]; // undefined
```

## Finding Text

### `indexOf()`

The `indexOf(searchValue)` method returns the starting index of the first match.

```javascript
let country = "Bharat";
console.log(country.indexOf("ha")); // 2
```

If the text is not found, it returns `-1`.

```javascript
"Bharat".indexOf("z"); // -1
```

## Checking the Start or End

### `startsWith()`

`startsWith(searchValue)` checks whether a string begins with the supplied text.

```javascript
"Bharat".startsWith("Bh"); // true
"Bharat".startsWith("at"); // false
```

### `endsWith()`

`endsWith(searchValue)` checks whether a string ends with the supplied text.

```javascript
"Bharat".endsWith("at"); // true
"Bharat".endsWith("Bh"); // false
```

Both methods are case-sensitive:

```javascript
"Bharat".startsWith("bh"); // false
```

## String Methods Summary

| Method or property | Purpose | Example |
| --- | --- | --- |
| `length` | Counts characters | `"Hello".length` |
| `toUpperCase()` | Converts to uppercase | `"Bharat".toUpperCase()` |
| `toLowerCase()` | Converts to lowercase | `"Bharat".toLowerCase()` |
| `slice(start, end)` | Returns a section | `"Bharat".slice(1, 4)` |
| `replace(old, new)` | Replaces matching text | `"Bharat".replace("Bh", "47")` |
| `concat()` | Joins strings | `"My".concat("Bharat")` |
| `trim()` | Removes outer whitespace | `" Hello ".trim()` |
| `charAt(index)` | Gets a character | `"My".charAt(0)` |
| `indexOf(text)` | Finds text position | `"Bharat".indexOf("ha")` |
| `startsWith(text)` | Checks the beginning | `"Bharat".startsWith("Bh")` |
| `endsWith(text)` | Checks the end | `"Bharat".endsWith("at")` |

## Important JavaScript String Behavior

- String indexes begin at `0`.
- String length counts characters.
- Strings are immutable.
- String methods usually return a new value.
- String searches are case-sensitive.
- Template literals use backticks.
- `\n` creates a new line.

## Practice Tasks

1. Print every character of `"JavaScript"` using indexing.
2. Print the first and last character of a string.
3. Convert `"India"` to uppercase and lowercase.
4. Use `slice()` to extract `"Script"` from `"JavaScript"`.
5. Replace `"a"` in `"Java"` and observe that only the first match may change.
6. Join first name and last name using both `concat()` and a template literal.
7. Remove extra spaces with `trim()`.
8. Check whether `"Frontend"` starts with `"Front"` and ends with `"end"`.
9. Find the index of `"ha"` in `"Bharat"`.
