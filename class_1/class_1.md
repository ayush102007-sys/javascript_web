# Class 1: JavaScript Fundamentals

This folder introduces JavaScript basics and shows how JavaScript can interact with a web page.

## Files

- `index.html` creates a simple webpage containing a `<div>` with the class `box`, a submit button, and a link to `script.js`.
- `script.js` demonstrates browser dialogs, console output, variables, conditions, and DOM changes.
- `new.js` provides additional basic `console.log()` examples.

## Concepts Covered

### Displaying and Reading Information

- `alert()` shows a message in a popup dialog.
- `prompt()` asks the user for input and stores the result as a string.
- `confirm()` asks for confirmation and returns `true` or `false`.
- `console.log()` prints values to the browser developer console.

### Variables and Conditions

The `var` keyword creates a variable:

```javascript
var a = prompt("Enter your age");
```

An `if...else` statement runs code based on a condition:

```javascript
if (isTrue) {
    console.log("Your computer is blasting");
} else {
    console.log("Your computer is safe");
}
```

String concatenation combines text and a variable:

```javascript
console.log("Your age is " + a);
```

### Changing the Document

JavaScript can update browser properties:

```javascript
document.title = "Javascript Fundamentals";
document.body.style.backgroundColor = "blue";
```

- `document.title` changes the text shown in the browser tab.
- `document.body.style.backgroundColor` changes the page background color.

## Running the Example

1. Open `index.html` in a web browser.
2. Open the browser developer console:
   - Press `F12`, or
   - Right-click the page and select **Inspect**, then open the **Console** tab.
3. Allow the page to run the alert and confirmation dialogs.
4. Enter a value in the prompt when it appears.

## Practice Tasks

- Replace `var` with `const` or `let` and explain the difference.
- Change the background color to a color of your choice.
- Ask for the user's name and display it in a console message.
- Change the text inside the `.box` element using JavaScript.
- Add a button click event instead of changing the page immediately.
