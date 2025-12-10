const uniqueNames = (names) => {
    const lowercase = names.map((name) => name.toLowerCase());
    const filtered = names.filter((name, index) => names.indexOf(name) === index);

    return filtered;
}

console.log(uniqueNames(["Maya", "Carlos", "maya", "sarah", "CARLOS"]));
// ["Maya", "Carlos", "sarah"]

console.log(uniqueNames(["ALEX", "Alex", "alex", "AlEx"]));
// ["ALEX"]
