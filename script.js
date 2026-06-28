
//To load all the saved calender details when my page loads
let calendarStuff = JSON.parse(localStorage.getItem('calendarSaves')) || [];


//Global stuff
const detailsBox = document.getElementById('detailsDiv');



//Event box functionalites

function eventTemplate(){
    detailsBox.innerHTML = "";

        detailsBox.innerHTML = `
        <div class="event-text"> 
            <p class="event-dateTitle">DATE: </p>
            From <input type="date" class="startEvent-date date"> to <input type="date" class="endEvent-date date">
        </div>

        
        <div class="event-text">
            <p class="event-timeTitle">TIME: </p>
            From <input type="time" class="startEvent-time time"> to <input type="time" class="endEvent-time time">
        </div>

        <div class="event-text">
            <p class="event-detailsTitle">Event Details: </p>
            <textarea id="eventDetailsText" placeholder="What is this event about?"></textarea><br>
        </div>

        <button type="button" id="eventSubmit-button">SAVE</button>
        `
    document.getElementById('eventSubmit-button').addEventListener('click', saveEvents)
}



function saveEvents(event){
    event.preventDefault()
    let eventTitle = document.getElementById('title').value;
    let eventDueDate = document.querySelector('.startEvent-date').value;
    let eventDueTime = document.querySelector('.startEvent-time').value;
    let eventDetailsText = document.getElementById('eventDetailsText').value;

    if(eventTitle===""  || eventDueDate===""  || eventDueTime===""  || eventDetailsText===""){

        alert('Please fill in all the fields!')
        return

    } else {

        let newEvent = {
            id: Date.now(),
            title: eventTitle,
            dueDate: eventDueDate,
            dueTime: eventDueTime,
            details: eventDetailsText,
            type: "EVENT"
        }

        calendarStuff.push(newEvent);
        localStorage.setItem('calendarSaves', JSON.stringify(calendarStuff))

        document.getElementById('title').value = "";
        document.querySelector('.startEvent-date').value = "";
        document.querySelector('.startEvent-time').value = "";
        document.getElementById('eventDetailsText').value = "";
        
        updateCalender()
        alert('calender updated!')
    }
}


//Task box functionalities

function taskTemplate(){
    
    detailsBox.innerHTML = "";

        detailsBox.innerHTML = `
        <p class="task-text"> 
            Due <input type="date" class="startTask-date date"> at <input type="time" class="startTask-time time">
        </p>

        <p class="task-text">Task Details: </p>
            <textarea id="taskDetailsText" placeholder="What is this task about?"></textarea><br>
        </p>

        <button type="button" id="taskSubmit-button">SAVE</button>
        `
    document.getElementById('taskSubmit-button').addEventListener('click', saveTasks)
    
    
}


function saveTasks(event){
    event.preventDefault()
    let taskTitle = document.getElementById('title').value;
    let taskDueDate = document.querySelector('.startTask-date').value;
    let taskDueTime = document.querySelector('.startTask-time').value;
    let taskDetailsText = document.getElementById('taskDetailsText').value;

    if(taskTitle===""  || taskDueDate===""  || taskDueTime===""  || taskDetailsText===""){

        alert('Please fill in all the fields!')
        return

    } else {
        let newTask = {
            id: Date.now(),
            title: taskTitle,
            dueDate: taskDueDate,
            dueTime: taskDueTime,
            details: taskDetailsText,
            type: "TASK"
        }

        calendarStuff.push(newTask);
        localStorage.setItem('calendarSaves', JSON.stringify(calendarStuff))

        document.getElementById('title').value = "";
        document.querySelector('.startTask-date').value = "";
        document.querySelector('.startTask-time').value = "";
        document.getElementById('taskDetailsText').value = "";

        updateCalender()
        alert('calender updated!')
    }

}

function updateCalender(){
    calendarStuff.forEach(item => {
        let matchingDate = document.querySelector(`[data-date="${item.dueDate}"]`);

        if(matchingDate){
            let indicator = document.createElement('p');
            indicator.innerText = item.title
            indicator.style.borderRadius = "2vw"
            indicator.style.textAlign = "center"
            indicator.style.padding = "1vh 1vw"
            indicator.style.margin = "1vh 1vw"

            if(item.type==="TASK"){
                indicator.className += "task-badge"
            } else if (item.type==="EVENT"){
                indicator.className += "event-badge"
            }

            matchingDate.appendChild(indicator);
        }
    })

}

function dayEventListeners(){
    let dateCells = document.querySelectorAll('[data-date]')

    dateCells.forEach(item => item.addEventListener("click", () => {
        let clickedDate = item.dataset.date;
        showDayItems(clickedDate)
    }))
}

function showDayItems(clickedDate){
    let selectedDayItems = calendarStuff.filter(item => dueDate === clickedDate)

    console.log(`Items for ${clickedDate} found`)   
}

dayEventListeners()
updateCalender()