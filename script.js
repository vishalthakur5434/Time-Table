const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const subjects = ["Math-1", "English", "Science-1", "History", "Computer", "Sports",
     "Marathi" , "Geography", "Hindi", "Art","Economics", "Math-2", "Science-2", 
     "Physics", "Chemistry", "Biology", "Political<br>Science"];
const breakTime = ["Break"];

function generateTimetable() {
    const tbody = document.querySelector("#timetable tbody");
    tbody.innerHTML = "";

    days.forEach(day => {
        let row = "<tr>";
        row += `<td>${day}</td>`;

        let shuffled = [...subjects].sort(() => 0.5 - Math.random());

        for (let i = 0; i < 8; i++) {
        if (i === 3) { 
            row += `<td>recess</td>`;   // empty recess column
        } else {
            row += `<td>${shuffled[i]}</td>`;
        }
}
        row += "</tr>";
        tbody.innerHTML += row;
    });
}
