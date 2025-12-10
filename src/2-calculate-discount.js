/* 
Analyze the following code. Identify the bug and fix it. Then, below, explain what the bug was using scope terminology.

<Your analysis goes here>
In lines 10 and 12, the discountRate variable was declared using const which is block-scoped, preventing access of the variable outside of the block that they were defined. In line 15 when we try accessing that variable, a referenceError is thrown as discountRate is undefined within the scope of the function.
*/
const calculateDiscount = (price) => {
  let discountRate;
  if (price > 100) {
    discountRate = 0.1;
  } else {
    discountRate = 0.05;
  }

  const discount = price * discountRate;
  return price - discount;
}

console.log(calculateDiscount(150)); // This should print 135
