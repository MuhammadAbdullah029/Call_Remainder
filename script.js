// Selectors
let displayform = document.querySelector(".displayform");
let cancelform = document.querySelector(".cancelform");
let formCon = document.querySelector(".formContainer");
let form = document.querySelector(".form");
let stack = document.querySelector('.stack');
let upbtn = document.querySelector('.upBtn');
let downbtn = document.querySelector('.downBtn');

// Form fields
const imgUrlInput = document.querySelector('input[placeholder="Enter Image URL"]');
const fullNameInput = document.querySelector('input[placeholder="Enter Full Name"]');
const homeTownInput = document.querySelector('input[placeholder="Enter Home Town"]');
const purposeInput = document.querySelector('input[placeholder="i.e Quick call for Interview "]');

// Radio buttons (group)
const categoryRadios = document.querySelectorAll('input[name="choice"]');

// Individual radio buttons
const emergencyRadio = document.querySelector('#emergency');
const importantRadio = document.querySelector('#important');
const urgentRadio = document.querySelector('#urgent');
const noRushRadio = document.querySelector('#norush');

// Buttons
const createButton = document.querySelector('button[type="submit"]');
const cancelButton = document.querySelector('button[type="reset"].cancelform');


// Event listeners

function saveToLocalStorage(obj) {
    if (localStorage.getItem("tasks") === null) {
        let oldTask = [];
        oldTask.push(obj);
        localStorage.setItem("tasks", JSON.stringify(oldTask));
    } else {
        let oldTask = localStorage.getItem("tasks");
        oldTask = JSON.parse(oldTask);
        oldTask.push(obj);
        localStorage.setItem("tasks", JSON.stringify(oldTask));
    }
}

displayform.addEventListener('click', function () {
    formCon.style.display = "initial"
});
cancelform.addEventListener('click', function () {
    formCon.style.display = "none"
});

form.addEventListener('submit', function (e) {
    e.preventDefault();

    const imageURL = imgUrlInput.value.trim();
    const name = fullNameInput.value.trim();
    const ht = homeTownInput.value.trim();
    const purpose = purposeInput.value.trim();
    const selectedCategory = Array.from(categoryRadios).find(radio => radio.checked);

    let selected = false;

    categoryRadios.forEach((cat) => {
        if (cat.checked) {
            selected = cat.value;
        }

    })

    // Individual field checks
    if (imageURL === "") {
        alert("Please enter Image URL");
        return;
    }
    if (name === "") {
        alert("Please enter Full Name");
        return;
    }
    if (ht === "") {
        alert("Please enter Home Town");
        return;
    }
    if (purpose === "") {
        alert("Please enter the Purpose");
        return;
    }
    if (!selectedCategory) {
        alert("Please select a Category");
        return;
    }

    saveToLocalStorage({
        imageURL,
        name,
        ht,
        purpose,
        selected
    });

    form.reset();
    formCon.style.display = "none";
    showCards();
})


function showCards() {
    let allTasks = JSON.parse(localStorage.getItem("tasks"));

    allTasks.forEach(function (task) {
        // Create the main card container
        const card = document.createElement("div");
        card.className = "card";

        // Create and append the pic container with image
        const pic = document.createElement("div");
        pic.className = "pic";
        const img = document.createElement("img");
        img.src = task.imageURL;
        img.alt = "";
        pic.appendChild(img);
        card.appendChild(pic);

        // Create and append the first flex container with h3
        const flex1 = document.createElement("div");
        flex1.className = "flex";
        const h3 = document.createElement("h3");
        h3.textContent = task.name;
        flex1.appendChild(h3);
        card.appendChild(flex1);

        // Create and append the second flex container (Home Town)
        const flex2 = document.createElement("div");
        flex2.className = "flex";
        const h5_1 = document.createElement("h5");
        h5_1.textContent = "Home Town";
        const p1 = document.createElement("p");
        p1.textContent = task.ht;
        flex2.appendChild(h5_1);
        flex2.appendChild(p1);
        card.appendChild(flex2);

        // Create and append the third flex container (Purpose)
        const flex3 = document.createElement("div");
        flex3.className = "flex";
        const h5_2 = document.createElement("h5");
        h5_2.textContent = "Purpose";
        const p2 = document.createElement("p");
        p2.textContent = task.purpose;
        flex3.appendChild(h5_2);
        flex3.appendChild(p2);
        card.appendChild(flex3);

        // Create and append the emergency paragraph
        const emergency = document.createElement("p");
        emergency.className = "bc";
        if (task.selected === "Emergency") {
            emergency.classList.add("br");
        }else if(task.selected === "Important"){
            emergency.classList.add("bo");
        }else if(task.selected === "Urgent"){
            emergency.classList.add("by");
        }else{
            emergency.classList.add("bn");
        }
        emergency.textContent = task.selected;
        card.appendChild(emergency);

        const call = document.createElement("a");
        call.className = "call"
        call.textContent = "Call";
        card.appendChild(call)

        // Optional: append the card to the document body or a container
        stack.appendChild(card);

    })
}

showCards();


upbtn.addEventListener('click', function(){
    let lastChild = stack.lastElementChild;
    if (lastChild) {
        stack.insertBefore(lastChild, stack.firstElementChild)
    }
});
downbtn.addEventListener('click', function(){
    let firstChild = stack.firstElementChild;
    if (firstChild) {
        stack.appendChild(firstChild);
    }
});