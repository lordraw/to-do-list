// let title = document. querySelector("#title");
// title.computedStyleMap.color = "indego";

// let pargaraphs = document.querySelectorAll("p");
// pargaraphs.forEach((pargaraphs) => {
// pargaraphs.style.border = "32px";
// });

// let highlightedElement = document.querySelectorAll(".paragraph-highlight");
// highlightedElement.forEach((element)=> {
//     element.style.border = "1px solid red" 
// });

// // add event listenerto the button.
// let button = document.querySelector("#btn");
// button.addEventListener("click",() => {
//     alert("Button clicked");
// });
// button.addEventListener("mouse hoverd")




// let input = document.getElementById("text-input");
// input.addEventListener("keypress", function(event){
//     console.log("you pressed: " + event.key);
// });

// function addTodo() {
//     //Get input value
//     const input = document.getElementById("todo-input");
//     const taskText = input.value.trim();

//     if (taskText === "") {
//         alert("Please enter a task");
//         return;
//     }

//     // create a new list item

//     const listItem = document.createElement("li");
//     listItem.textContent = taskText;

//     //Append to the list
//     const todoList = document.getElementById("todo-list");
//     todoList.appendChild(listItem);

//     //clear input field
//     input.value = "";

// }


// function addParagraph() {
//     // Create a new <P> Element
//     const newparagraph = document.createElement("p");
//     // Add some text to it
//     newparagraph.textContent = " this is a new paragraph.";

//     //  Find the input container
//     const container = document.getElementById("container");

//     // append the paragraph to the container
//     container.appendChild(newparagraph);

function addParagraph(){
    const container = document.getElementById("paragraph-container");
    const p = document.createElement("p");
    p.textContent = "this is a new paragraph.";
    container.appendChild(p);
}
    function removelastparagraph() {
        const container = document.getElementById("paragraph-container");
        if (container.lastChild){
            container.removeChild(container.lastChild);
        } else {
            alert("No more paragraph to remove!!");
        }
    }
