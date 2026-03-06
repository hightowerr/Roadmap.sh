export interface FlashCard {
  id: string;
  question: string;
  answer: string;
  category?: string;
}

export const flashcards: FlashCard[] = [
  {
    id: "1",
    question: "What is a closure in JavaScript?",
    answer:
      "A closure is a function that has access to variables in its outer (enclosing) lexical scope, even after the outer function has returned.",
    category: "Fundamentals",
  },
  {
    id: "2",
    question: "What is the difference between let, const, and var?",
    answer:
      'var is function-scoped and hoisted. let and const are block-scoped. const cannot be reassigned, but let can. All are hoisted, but let/const are in a "temporal dead zone" until initialized.',
    category: "Variables",
  },
  {
    id: "3",
    question: "What is event bubbling?",
    answer:
      "Event bubbling is when an event starts at the target element and propagates up through its ancestors to the document root. You can stop it with event.stopPropagation().",
    category: "DOM",
  },
  {
    id: "4",
    question: "What is the difference between == and ===?",
    answer:
      "== performs type coercion before comparison. === (strict equality) compares both value and type without coercion. Always prefer === to avoid unexpected results.",
    category: "Operators",
  },
  {
    id: "5",
    question: "What is a Promise?",
    answer:
      "A Promise is an object representing the eventual completion or failure of an asynchronous operation. It has three states: pending, fulfilled, or rejected.",
    category: "Async",
  },
  {
    id: "6",
    question: "What is the purpose of async/await?",
    answer:
      "async/await provides syntactic sugar over Promises, making asynchronous code look and behave more like synchronous code. async functions always return a Promise.",
    category: "Async",
  },
  {
    id: "7",
    question: 'What is the "this" keyword in JavaScript?',
    answer:
      "this refers to the object that is executing the current function. Its value depends on how the function is called: method call, regular function, arrow function, or constructor.",
    category: "Functions",
  },
  {
    id: "8",
    question: "What are arrow functions?",
    answer:
      'Arrow functions are a shorter syntax for writing functions. They do not have their own "this" binding, cannot be used as constructors, and do not have an arguments object.',
    category: "Functions",
  },
  {
    id: "9",
    question: "What is destructuring?",
    answer:
      "Destructuring is a syntax for extracting values from arrays or properties from objects into distinct variables. Example: const { name, age } = person;",
    category: "ES6+",
  },
  {
    id: "10",
    question: "What is the spread operator?",
    answer:
      "The spread operator (...) expands an iterable (like an array) into individual elements. Useful for copying arrays, merging objects, and passing arguments.",
    category: "ES6+",
  },
  {
    id: "11",
    question: "What is prototypal inheritance?",
    answer:
      "JavaScript uses prototypal inheritance where objects can inherit properties and methods from other objects through the prototype chain.",
    category: "OOP",
  },
  {
    id: "12",
    question: "What is the difference between null and undefined?",
    answer:
      'undefined means a variable has been declared but not assigned a value. null is an intentional assignment representing "no value". typeof null returns "object" (legacy bug).',
    category: "Types",
  },
  {
    id: "13",
    question: "What is hoisting?",
    answer:
      "Hoisting is JavaScript's behavior of moving declarations to the top of their scope during compilation. Function declarations are fully hoisted; var is hoisted but not initialized.",
    category: "Fundamentals",
  },
  {
    id: "14",
    question: "What are template literals?",
    answer:
      "Template literals use backticks (`) for strings and support multi-line strings and string interpolation with ${expression} syntax.",
    category: "ES6+",
  },
  {
    id: "15",
    question: "What is the event loop?",
    answer:
      "The event loop is JavaScript's concurrency model. It continuously checks the call stack and task queue, executing tasks when the stack is empty.",
    category: "Advanced",
  },
  {
    id: "16",
    question: "What are higher-order functions?",
    answer:
      "Higher-order functions are functions that take other functions as arguments or return functions. Examples: map, filter, reduce.",
    category: "Functions",
  },
  {
    id: "17",
    question: "What is the difference between map and forEach?",
    answer:
      "map creates and returns a new array with transformed elements. forEach just iterates and returns undefined. Use map when you need a transformed array.",
    category: "Arrays",
  },
  {
    id: "18",
    question: "What is a callback function?",
    answer:
      "A callback is a function passed as an argument to another function, to be executed later. Commonly used for async operations and event handlers.",
    category: "Functions",
  },
  {
    id: "19",
    question: "What is the DOM?",
    answer:
      "The Document Object Model (DOM) is a programming interface for HTML documents. It represents the page structure as a tree of objects that can be manipulated with JavaScript.",
    category: "DOM",
  },
  {
    id: "20",
    question: "What is strict mode?",
    answer:
      '"use strict" enables strict mode, which catches common coding errors, prevents use of certain syntax, and makes JavaScript more secure and optimized.',
    category: "Fundamentals",
  },
  {
    id: "21",
    question: "What is JSON?",
    answer:
      "JSON (JavaScript Object Notation) is a text format for storing and transporting data. Use JSON.parse() to convert JSON to objects and JSON.stringify() to convert objects to JSON.",
    category: "Data",
  },
  {
    id: "22",
    question: "What are modules in JavaScript?",
    answer:
      "Modules let you split code into separate files with their own scope. Use export to expose values and import to consume them. ES6 modules use import/export syntax.",
    category: "ES6+",
  },
];
