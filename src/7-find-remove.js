/* 
Analyze the following code. Explain what happens when the function is called. Then, identify the bug and fix it.

<Your explanation goes here>
The findAndRemove function takes in an array and a value to be removed from that array as arguments. With how this code is written, if 
the target isn't found within the array, the last element will be removed instead. To avoid this, we check to see if the index of the target is greater than -1 
to make sure it exists.
*/
const findAndRemove = (arr, target) => {
  const index = arr.indexOf(target);
  if (index > -1) {
    arr.splice(index, 1);
  }
  return arr;
}

const items = ["apple", "banana", "orange"];
findAndRemove(items, "grape");
console.log(items); // This should print ["apple", "banana", "orange"]
