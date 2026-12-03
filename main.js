
class Student {
    #subject1;
    #subject2;
    #subject3;
    #attendance;

    constructor(name, subject1, subject2, subject3, attendance) {
        if (!name || name.trim() === "") {
            throw new Error("من فضلك أدخل اسم الطالب");
        }

        this.name = name;
        this.subject1 = subject1;
        this.subject2 = subject2;
        this.subject3 = subject3;
        this.attendance = attendance;
    }

    set subject1(value) {
        if (value === "" || value < 0 || value > 100) {
            throw new Error("درجة المادة الأولى غير صحيحة");
        }
        this.#subject1 = Number(value);
    }

    get subject1() {
        return this.#subject1;
    }

    set subject2(value) {
        if (value === "" || value < 0 || value > 100) {
            throw new Error("درجة المادة الثانية غير صحيحة");
        }
        this.#subject2 = Number(value);
    }

    get subject2() {
        return this.#subject2;
    }

    set subject3(value) {
        if (value === "" || value < 0 || value > 100) {
            throw new Error("درجة المادة الثالثة غير صحيحة");
        }
        this.#subject3 = Number(value);
    }

    get subject3() {
        return this.#subject3;
    }

    set attendance(value) {
        if (value === "" || value < 0 || value > 100) {
            throw new Error("نسبة الحضور غير صحيحة");
        }
        this.#attendance = Number(value);
    }

    get attendance() {
        return this.#attendance;
    }

    getAverage() {
        return (this.#subject1 + this.#subject2 + this.#subject3) / 3;
    }
}

// مصفوفة حفظ الطلاب
let studentsList = [];

// الإمساك بعناصر الشاشة
const studentName = document.getElementById("studentName");
const subject1 = document.getElementById("subject1");
const subject2 = document.getElementById("subject2");
const subject3 = document.getElementById("subject3");
const attendance = document.getElementById("attendance");

const errorBox = document.getElementById("errorBox");
const studentsDisplay = document.getElementById("studentsDisplay");
const reportBox = document.getElementById("reportBox");

// إضافة طالب
function addStudent() {
    try {
        errorBox.innerHTML = "";

        const student = new Student(
            studentName.value,
            subject1.value,
            subject2.value,
            subject3.value,
            attendance.value
        );

        studentsList.push(student);

        studentsDisplay.innerHTML += `
            <p>
                اسم الطالب: ${student.name}
                - المتوسط: ${student.getAverage().toFixed(2)}
            </p>
        `;

        studentName.value = "";
        subject1.value = "";
        subject2.value = "";
        subject3.value = "";
        attendance.value = "";

    } catch (error) {
        errorBox.innerHTML = error.message;
    }
}

function activateMercy() {
    errorBox.innerHTML = "";

    const strugglingStudents = studentsList.filter(student => {
        return student.getAverage() >= 40 &&
               student.getAverage() <= 49;
    });

    const newAverages = strugglingStudents.map(student => {
        return student.getAverage() + 5;
    });

    let generalAverage = 0;

    if (strugglingStudents.length > 0) {
        const total = newAverages.reduce((sum, average) => {
            return sum + average;
        }, 0);

        generalAverage = total / strugglingStudents.length;
    }

    reportBox.innerHTML = `
        <h4>التقرير النهائي للجنة الرأفة</h4>
        <p>عدد الطلاب المتعثرين: ${strugglingStudents.length}</p>

        <h5>أسماء الطلاب:</h5>

        <ul>
            ${strugglingStudents.map(student => `
                <li>${student.name}</li>
            `).join("")}
        </ul>

        <p>
            المتوسط العام بعد الرأفة:
            ${generalAverage.toFixed(2)}
        </p>
    `;
}
