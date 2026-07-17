function calculateGrade()
{
    let name = document.getElementById("name").value;
    let mark1 = Number(document.getElementById("mark1").value);
    let mark2 = Number(document.getElementById("mark2").value);
    let mark3 = Number(document.getElementById("mark3").value);
    let total = mark1 + mark2 + mark3;
    let average = total / 3;

    let grade;

    if(average >= 90)
    {
        grade = "A";
    }
    else if(average >= 75)
    {
        grade = "B";
    }
    else if(average >= 50)
    {
        grade = "C";
    }
    else
    {
        grade = "Fail";
    }

    let subjects = ["Java", "HTML", "JavaScript"];
    let student = {
        studentName: name,
        totalMarks: total,
        averageMarks: average.toFixed(2),
        studentGrade: grade
    };

    document.getElementById("output").innerHTML =
    "<h3>Student Details</h3>" +
    "<p><b>Name:</b> " + student.studentName + "</p>" +
    "<p><b>Total Marks:</b> " + student.totalMarks + "</p>" +
    "<p><b>Average:</b> " + student.averageMarks + "</p>" +
    "<p><b>Grade:</b> " + student.studentGrade + "</p>" +
    "<p><b>Subjects:</b> " + subjects.join(", ") + "</p>";
}