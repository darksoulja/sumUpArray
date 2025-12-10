// 1. Declare the array in the global scope
const itemsArray = [];
//2. Declare where the list will be from HTML side
const myList = document.getElementById('myList');
const mySuming = document.getElementById('suming');
let sum = 0; 

function addItemToArray() {
    // 2. Get the input element and its value
    const inputElement = document.getElementById('itemInput');
    const newItem = inputElement.value;
    // 3. Add the value to the array if it's not empty
    if (newItem.trim() !== '') {
        itemsArray.push(newItem); // Use the push method
        console.log(itemsArray); // Log the array to the console for verification
        const newLi = document.createElement('li'); //creating li
        const input = document.createTextNode(newItem); //input value
        newLi.appendChild(input);
        myList.appendChild(newLi);
    }
}

//suming up array of numbers - parseFloat so it can also do decimals
function sumUpArray(num) {
    itemsArray.forEach(num=>{
        sum+=parseFloat(num); 
    });
    console.log(sum); //double check to see if the sum worked! 
    mySuming.innerHTML="Total sum: " + " " + sum;
    sum = 0; 
}




