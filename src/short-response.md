# Short Responses

For this short response assignment, aim to write a response with the following qualities (your instructor will give you feedback on these areas):
- [] Addresses all parts of the prompt
- [] Accurately uses relevant technical terminology
- [] Is free of grammar and spelling mistakes (double check with grammarly!)
- [] Uses markdown to enhance readability (preview in VS Code with Command/Control + Shift + V)
- [] Is easy to comprehend

For each prompt below, write your response in the space provided. Aim to answer each prompt in 2-5 concise sentences. Make sure to preview your markdown to check how it is rendered before submitting.

## Prompt 1

Using the code block below, explain what it means for a function call to be an "expression that resolves/evaluates to a value."

```js
const double = (num) => {
  return num * 2;
}

const result = double(5);
```

In your response, make sure to cover the following details:
1. Explain what an "expression" is.
2. Explain how it is determined what value a function call will resolve/evaluate to.
3. Explain why function calls sometimes resolve/evaluate to `undefined`.

### Response 1

Expressions are pieces of code that evaluate to a value. Function calls will resolve to an expression based on what is being returned within that function. Although a function may not have a return statement, it will implicitly evaluate to `undefined`.

In the code above, a function called `double` is declared. Within that function the expression that is being returned is `num * 2`. When double is invoked in line 21, it evaluates to 10 because of the return statement. If we were to remove it, the function would implicitly evaluate to `undefined`.


---

## Prompt 2

Analyze the following code. Then, fill in the template below with the callstack and the values of all variables at the moment when the `getFirstLetter()` function has just been called *for the first time* but has NOT yet returned.

```js
const buildProfile = (firstName, lastName, age) => {
  const fullName = createFullName(firstName, lastName);
  const initials = extractInitials(firstName, lastName);
  const bio = `${fullName} (${initials}) - Age: ${age}`;
  return bio;
}

const createFullName = (first, last) => {
  const fullName = first + " " + last;
  return fullName;
}

const extractInitials = (first, last) => {
  const firstInitial = getFirstLetter(first); // <--- we're in this function call
  const lastInitial = getFirstLetter(last);
  return firstInitial + lastInitial;
}

const getFirstLetter = (name) => {
  // ***draw the callstack at this moment before the return***
  return name[0].toUpperCase();
}

const userProfile = buildProfile("reuben", "ogbonna", 24);
console.log(userProfile); // reuben ogbonna (RO) - Age: 24
```

**Your response should include:**

1. A diagram of the callstack showing all functions currently executing (most recent calls at the top)
2. All variables in each scope with their current values
   - Use `waiting` for variables waiting to receive a value from a function call
   - Use `undefined` for variables not yet assigned a value

### Response 2

```
Callstack: (recent calls at the top)
---------------------------
[getFirstLetter()]
[extractInitials()]
[buildProfile()]
[global]


Variables by Scope:
---------------------------
Global Scope:
- buildProfile = function
- createFullName = function
- extractInitials = function
- getFirstLetter = function
- userProfile = waiting

buildProfile() scope:
- firstName = 'rueben'
- lastName = 'ogbonna'
- age = 24
- fullName = 'rueben ogbonna'
- initials = waiting
- bio = undefined

createFullName() scope:
- (list any parameters/variables)
- first = 'rueben'
- last= 'ogbonna'
- fullName = 'rueben ogbonna'
extractInitials() scope:
- first = 'rueben'
- last = 'ogbonna'
- firstInitial = waiting
- lastInitial = undefined

getFirstLetter() scope:
- name = 'rueben'
```

---

## Prompt 3

These two code snippets look similar but behave differently. Explain what each one prints and WHY they produce different results. Use the proper scope terminology in your explanation. Feel free to run these code blocks.

Example A:

```js
let count = 0;

const incrementA = () => {
  count = count + 1;
}

incrementA();
console.log(count);
```

Example B

```js
let count = 0;

const incrementB = () => {
  let count = 0;
  count = count + 1;
}

incrementB();
console.log(count);
```

### Response 3

In example A, the `count` variable will produce `1`. This is because within the the `incrementA()` function, it has access to `count` defined within the global scope and adds one to it every time the function is invoked. In example B, the `count` variable produces `0` because `count` is redefined within `incrementB()` function using the `let` keyword which is **block-scoped**. When `count` is logged to the console, it is referring to the one defined in global scope rather than the scope of the `incrementB` function. 

---

## Prompt 4

You need to remove a student's name from an array of enrolled students. Your coworker suggests two approaches:

```js
// Approach A:
const index = students.indexOf(nameToRemove);
students.splice(index, 1);

// Approach B:
const newStudents = [];
for (let i = 0; i < students.length; i++) {
  if (students[i] !== nameToRemove) {
    newStudents.push(students[i]);
  }
}
```

Which approach would you choose and why? In your answer, identify at least one potential bug and explain the tradeoff between these approaches.

### Response 4

I would choose approach A because we're able to directly modify the original `students` array which makes the most sense in this case as that student is no longer enrolled. With approach B, the `students` array stays the same and each time a student needs to be removed, a new array has to be created. One bug with approach A is that if the student that is passed into the `indexOf()` method doesn't exist, then the last student in the array will be removed instead.

---

## Prompt 5

Label the basic array methods below with a 1-sentence description of what they do. Indicate with `(mutating)` or `(non-mutating)` whether or not the method directly mutates the array

### Response 5

- `push(value)` - This array method adds an element to the end of an array.`(mutating)`
- `pop()` - This array method removes the last element of an array.`(mutating)`
- `shift()` - This array method removes the first element of an array.`(mutating)`
- `unshift(value)` - This array method adds an element to the beginning of an array.`(mutating)`
- `splice(index, deleteCount)` - This array method removes or replaces elements at a specific index of an array.`(mutating)`
- `slice(start, end)` - This array method extracts a specific portion of an array based on the start and end values.`(non-mutating)`
