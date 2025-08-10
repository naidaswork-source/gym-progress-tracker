document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("workoutForm");
    const tableBody = document.querySelector("#workoutTable tbody");
    const dateInput = document.getElementById("date");
    const timeInput = document.getElementById("time");

    // Auto-fill current date and time
    const now = new Date();
    dateInput.value = now.toISOString().split("T")[0];
    timeInput.value = now.toTimeString().slice(0, 5);

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const date = dateInput.value;
        const time = timeInput.value;
        const exercise = document.getElementById("exercise").value;
        const sets = document.getElementById("sets").value;
        const reps = document.getElementById("reps").value;
        const weight = document.getElementById("weight").value;
        const rest = document.getElementById("rest").value;

        const row = document.createElement("tr");
        row.innerHTML = `<td>${date}</td><td>${time}</td><td>${exercise}</td>
                         <td>${sets}</td><td>${reps}</td><td>${weight} kg</td><td>${rest} sec</td>`;

        tableBody.appendChild(row);
        form.reset();
        
        // Auto-fill date/time again after reset
        dateInput.value = now.toISOString().split("T")[0];
        timeInput.value = now.toTimeString().slice(0, 5);
    });
});
