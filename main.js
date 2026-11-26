// Student Class

class Student {

    #name;
    #gradeOne;
    #gradeTwo;
    #gradeThree;
    #attendance;

    constructor(name, gradeOne, gradeTwo, gradeThree, attendance) {

        this.name = name;
        this.gradeOne = gradeOne;
        this.gradeTwo = gradeTwo;
        this.gradeThree = gradeThree;
        this.attendance = attendance;

    }

    // Name Setter
    set name(value) {

        if (!value || value.trim() === "") {
            throw new Error("Please enter student name");
        }

        this.#name = value.trim();
    }

    get name() {
        return this.#name;
    }

    // Grade One Setter
    set gradeOne(value) {

        if (value === "" || !Number.isFinite(Number(value)) ||
            Number(value) < 0 || Number(value) > 100) {

            throw new Error("Grade One must be between 0 and 100");
        }

        this.#gradeOne = Number(value);
    }

    get gradeOne() {
        return this.#gradeOne;
    }

    // Grade Two Setter
    set gradeTwo(value) {

        if (value === "" || !Number.isFinite(Number(value)) ||
            Number(value) < 0 || Number(value) > 100) {

            throw new Error("Grade Two must be between 0 and 100");
        }

        this.#gradeTwo = Number(value);
    }

    get gradeTwo() {
        return this.#gradeTwo;
    }

    // Grade Three Setter
    set gradeThree(value) {

        if (value === "" || !Number.isFinite(Number(value)) ||
            Number(value) < 0 || Number(value) > 100) {

            throw new Error("Grade Three must be between 0 and 100");
        }

        this.#gradeThree = Number(value);
    }

    get gradeThree() {
        return this.#gradeThree;
    }

    // Attendance Setter
    set attendance(value) {

        if (value === "" || !Number.isFinite(Number(value)) ||
            Number(value) < 0 || Number(value) > 100) {

            throw new Error("Attendance must be between 0 and 100");
        }

        this.#attendance = Number(value);
    }

    get attendance() {
        return this.#attendance;
    }

    // Calculate Average
    get average() {

        return (
            this.#gradeOne +
            this.#gradeTwo +
            this.#gradeThree
        ) / 3;

    }

}


// Students Array

let studentsList = [];


// Get HTML Elements

const studentNameInput = document.getElementById("studentName");

const gradeOneInput = document.getElementById("gradeOne");

const gradeTwoInput = document.getElementById("gradeTwo");

const gradeThreeInput = document.getElementById("gradeThree");

const attendanceInput = document.getElementById("attendance");

const addStudentButton = document.getElementById("addStudent");

const graceButton = document.getElementById("graceButton");

const studentsDisplay = document.getElementById("studentsDisplay");

const errorMessage = document.getElementById("errorMessage");

const reportDisplay = document.getElementById("reportDisplay");


// Display Students Function

function displayStudents() {

    if (studentsList.length === 0) {

        studentsDisplay.innerHTML = "No students added yet.";

        return;
    }

    studentsDisplay.innerHTML = "";

    studentsList.forEach(function(student, index) {

        studentsDisplay.innerHTML += `
            <div class="border rounded p-3 mb-3">

                <h5>Student Number: ${index + 1}</h5>

                <p>Name: ${student.name}</p>

                <p>Grade One: ${student.gradeOne}</p>

                <p>Grade Two: ${student.gradeTwo}</p>

                <p>Grade Three: ${student.gradeThree}</p>

                <p>Attendance: ${student.attendance}%</p>

                <p>Average: ${student.average.toFixed(2)}</p>

            </div>
        `;

    });

}


// Add Student Button

addStudentButton.addEventListener("click", function() {

    try {

        const newStudent = new Student(
            studentNameInput.value,
            gradeOneInput.value,
            gradeTwoInput.value,
            gradeThreeInput.value,
            attendanceInput.value
        );

        studentsList.push(newStudent);

        errorMessage.innerHTML = "";

        displayStudents();

        studentNameInput.value = "";
        gradeOneInput.value = "";
        gradeTwoInput.value = "";
        gradeThreeInput.value = "";
        attendanceInput.value = "";

        reportDisplay.innerHTML = "";

    }

    catch(error) {

        errorMessage.innerHTML = error.message;

    }

});


// Grace Committee Button

graceButton.addEventListener("click", function() {

    // Filter Students

    const eligibleStudents = studentsList.filter(function(student) {

        return student.average >= 40 && student.average <= 49;

    });


    if (eligibleStudents.length === 0) {

        reportDisplay.innerHTML = `
            <p class="text-danger">
                No students are eligible for the Grace Committee.
            </p>
        `;

        return;
    }


    // Map Students and Add 5 Marks

    const updatedStudents = eligibleStudents.map(function(student) {

        return {

            name: student.name,

            oldAverage: student.average,

            newAverage: student.average + 5

        };

    });


    // Calculate General Average Using Reduce

    const totalAverage = updatedStudents.reduce(function(total, student) {

        return total + student.newAverage;

    }, 0);


    const generalAverage = totalAverage / updatedStudents.length;


    // Display Report

    reportDisplay.innerHTML = `

        <h4>Grace Committee Report</h4>

        <p>Number of Eligible Students: ${updatedStudents.length}</p>

        <h5>Eligible Students:</h5>

        ${updatedStudents.map(function(student) {

            return `
                <p>
                    ${student.name}
                    - Old Average: ${student.oldAverage.toFixed(2)}
                    - New Average: ${student.newAverage.toFixed(2)}
                </p>
            `;

        }).join("")}

        <hr>

        <h5>
            General Average After Grace:
            ${generalAverage.toFixed(2)}
        </h5>

    `;

});


console.log("Student Results Management System is ready!");