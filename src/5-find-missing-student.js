const findMissingStudent = (yesterday, today) => {
  // Your code here
  const missing = yesterday.filter((name) => !today.includes(name));
  return missing.join('');
}

console.log(findMissingStudent(
  ["Maya", "Reuben", "Sarah", "James"],
  ["Maya", "Sarah", "James"]
));
// "Reuben"

console.log(findMissingStudent(
  ["Alex", "Jordan"],
  ["Jordan", "Alex"]
));
// "" (no one missing)
