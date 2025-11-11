// TODO: Create a multiline string using template literals
const multilineString = `
my name is shaheedo  
`;
console.log(multilineString)
// TODO: Create a function that uses template literals for HTML generation
function Html(name, age, bio) {
    return `
    <div class="user-card">
      <h2>${name}</h2>
      <p>Age: ${age}</p>
      <p>${bio}</p>
    </div>
  `;
}
console.log(Html(`Yaseen`, 18, `I laugh alot .`))

// TODO: Convert regular functions to arrow functions
const Arrow = (name, age, bio) => `
  <div class="user-card">
    <h2>${name}</h2>
    <p>Age: ${age}</p>
    <p>${bio}</p>
  </div>
`;
console.log(Arrow(`Yaqoob`, 19, `I am expressive.`))
// TODO: Use arrow functions with array methods
const numbers = [1, 2, 3, 4, 5, 6];

const All_num = numbers.map(num => `Number: ${num}`);
console.log(All_num);