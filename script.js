// let currDate = document.getElementById("currDate");
// let dateOfBirth = document.querySelector("#DOB");
// const CalcAge = document.getElementById("CalcAge");
// const displayAge = document.getElementById("displayAge");
// const Age = document.getElementById("age");
// var today = new Date();
// currDate.innerText = `Today's Date is : ${today.toLocaleDateString('en-US')}`;

// CalcAge.addEventListener("click", () => {
//     var birthDate = new Date(dateOfBirth.value);
//     var age = today.getFullYear() - birthDate.getFullYear();
//     var m = today.getMonth() - birthDate.getMonth();
//     if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
//         age = age - 1;
//     }
//     displayAge.style.visibility = "visible";
//     Age.innerText = `You are ${age} years ${m + 1} month old.`
// });

let currDate = document.getElementById("currDate");
let dateOfBirth = document.querySelector("#DOB");
const CalcAge = document.getElementById("CalcAge");
const displayAge = document.getElementById("displayAge");
const Age = document.getElementById("age");

var today = new Date();
currDate.innerText = `Today's Date is : ${today.toLocaleDateString('en-US')}`;

CalcAge.addEventListener("click", () => {
    if (!dateOfBirth.value) {
        alert("Please enter your date of birth!");
        return;
    }

    var birthDate = new Date(dateOfBirth.value);
    var age = today.getFullYear() - birthDate.getFullYear();
    var monthDiff = today.getMonth() - birthDate.getMonth();
    var dayDiff = today.getDate() - birthDate.getDate();

    // Adjust if the current month is earlier than the birth month
    if (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)) {
        age--;
        monthDiff += 12; // Adjust month difference to reflect the previous year
    }

    // Adjust days and months if the current day is earlier than the birth day
    if (dayDiff < 0) {
        monthDiff--; // Reduce one month
        // Get the number of days in the previous month
        var previousMonth = new Date(today.getFullYear(), today.getMonth(), 0).getDate();
        dayDiff += previousMonth; // Add the days of the previous month
    }

    displayAge.style.visibility = "visible";
    Age.innerText = `You are ${age} years, ${monthDiff} months, and ${dayDiff} days old.`;
});
