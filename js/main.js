class Student {
    #grade1;
    #grade2;
    #grade3;
    #attendance;

    constructor(name, grade1, grade2, grade3, attendance) {
        if (name.trim() === "") {
            throw new Error("اكتب اسم الطالب الأول");
        }

        this.name = name.trim();
        this.grade1 = grade1;
        this.grade2 = grade2;
        this.grade3 = grade3;
        this.attendance = attendance;
    }

    checkNumber(value, message) {
        if (value === "" || isNaN(value) || value < 0 || value > 100) {
            throw new Error(message);
        }
        return Number(value);
    }

    set grade1(value) {
        this.#grade1 = this.checkNumber(value, "درجة المادة الأولى لازم تكون من 0 لـ 100");
    }

    get grade1() {
        return this.#grade1;
    }

    set grade2(value) {
        this.#grade2 = this.checkNumber(value, "درجة المادة التانية لازم تكون من 0 لـ 100");
    }

    get grade2() {
        return this.#grade2;
    }

    set grade3(value) {
        this.#grade3 = this.checkNumber(value, "درجة المادة التالتة لازم تكون من 0 لـ 100");
    }

    get grade3() {
        return this.#grade3;
    }

    set attendance(value) {
        this.#attendance = this.checkNumber(value, "نسبة الحضور لازم تكون من 0 لـ 100");
    }

    get attendance() {
        return this.#attendance;
    }

    getAverage() {
        return (this.grade1 + this.grade2 + this.grade3) / 3;
    }
}

const studentsList = [];
const nameInput = document.getElementById("studentName");
const grade1Input = document.getElementById("grade1");
const grade2Input = document.getElementById("grade2");
const grade3Input = document.getElementById("grade3");
const attendanceInput = document.getElementById("attendance");
const errorBox = document.getElementById("errorMessage");
const studentsDisplay = document.getElementById("studentsDisplay");
const report = document.getElementById("report");

function addParagraph(parent, text) {
    const paragraph = document.createElement("p");
    paragraph.textContent = text;
    parent.appendChild(paragraph);
}

function addStudent() {
    errorBox.textContent = "";

    try {
        const student = new Student(
            nameInput.value,
            grade1Input.value,
            grade2Input.value,
            grade3Input.value,
            attendanceInput.value
        );

        studentsList.push(student);
        addParagraph(studentsDisplay, student.name + " - متوسط الدرجات: " + student.getAverage().toFixed(2));

        nameInput.value = "";
        grade1Input.value = "";
        grade2Input.value = "";
        grade3Input.value = "";
        attendanceInput.value = "";
        report.innerHTML = "";
    } catch (error) {
        errorBox.textContent = error.message;
    }
}

function showMercyReport() {
    const failed = studentsList.filter(function(student) {
        const average = student.getAverage();
        return average >= 40 && average <= 49;
    });

    const results = failed.map(function(student) {
        return {
            name: student.name,
            average: student.getAverage() + 5
        };
    });

    let averageAfterMercy = 0;

    if (results.length > 0) {
        const total = results.reduce(function(sum, student) {
            return sum + student.average;
        }, 0);

        averageAfterMercy = total / results.length;
    }

    report.innerHTML = `
        <p>عدد الطلاب: ${results.length}</p>
        <p>أسماء الطلاب:</p>
        <div id="names"></div>
        <p>المتوسط بعد الرأفة: ${averageAfterMercy.toFixed(2)}</p>
    `;

    const names = document.getElementById("names");

    if (results.length === 0) {
        names.textContent = "مفيش طلاب محتاجين درجات رأفة";
    } else {
        for (let i = 0; i < results.length; i++) {
            addParagraph(names, results[i].name);
        }
    }
}

document.getElementById("addStudent").onclick = addStudent;
document.getElementById("mercyButton").onclick = showMercyReport;
