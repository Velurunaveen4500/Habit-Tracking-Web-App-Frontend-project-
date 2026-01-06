let habits = JSON.parse(localStorage.getItem("habits")) || [];
let completedCount = JSON.parse(localStorage.getItem("completedCount")) || 0;
let completedHabits = JSON.parse(localStorage.getItem("completedHabits")) || []; 

function addHabit() {
    let habitName = document.getElementById("habitInput").value;
    let day = document.getElementById("goalType").value;
    let time = document.getElementById("habitTime").value;

    if (habitName === "" || day === "" || time === "") {
        alert("Please select habit, day and time");
        return;
    }

    if (habits.some(h => h.name === habitName && h.day === day && h.time === time)) {
        alert("This habit already exists for the selected day and time");
        return;
    }

    habits.push({ name: habitName, day: day, time: time });
    saveData();
    displayHabits();
} 

function displayHabits() {
    let list = document.getElementById("habitList");
    list.innerHTML = "";

    habits.forEach((habit, index) => {
        let li = document.createElement("li");
        li.innerHTML = `${habit.name} - ${habit.day} <span class="time">@ ${habit.time}</span>`;

        // Click → mark done (record timestamp) & auto remove
        li.onclick = () => {
            const completedAt = new Date().toISOString();
            completedHabits.push({
                name: habit.name,
                day: habit.day,
                time: habit.time,
                completedAt: completedAt
            });

            habits.splice(index, 1);
            completedCount++;
            saveData();
            displayHabits();
            alert(`Completed "${habit.name}" at ${new Date(completedAt).toLocaleString()}`);
        };

        // Double-click → delete without marking complete
        li.ondblclick = (e) => {
            e.stopPropagation();
            if (confirm(`Delete "${habit.name}"?`)) {
                habits.splice(index, 1);
                saveData();
                displayHabits();
            }
        };

        list.appendChild(li);
    });

    updateProgress();
} 

function updateProgress() {
    let total = completedCount + habits.length;
    let percent = total === 0 ? 0 : Math.round((completedCount / total) * 100);

    document.getElementById("progressText").innerText =
        `Progress: ${percent}%`;

    document.getElementById("progressBar").style.width = percent + "%";
}

// 🔁 Reset Progress Bar
function resetProgress() {
    if (confirm("Reset progress bar?")) {
        completedCount = 0;
        saveData();
        updateProgress();
        alert("Progress has been cleared.");
    }
}

function saveData() {
    localStorage.setItem("habits", JSON.stringify(habits));
    localStorage.setItem("completedCount", JSON.stringify(completedCount));
    localStorage.setItem("completedHabits", JSON.stringify(completedHabits));
}

// Initial load
displayHabits();
