/*You need to create a Student Ranking Dashboard where a list of students with their scores is displayed. Users should be able to sort the list by the highest score and also search for a specific student by name.

Features to Implement:

Display a Table/List of Students.
Each student should have a name and a score.
Example: Name Score Alice 85 Bob 92 Charlie 78

Sorting by Score (Descending Order)

Add a "Sort by Score" button. When clicked, students should be sorted from highest to lowest score.
Search Filter for Student Name

Add an input box where users can type a student’s name. Filter the list to only show matching students as the user types. */



const students = [
    { id: 1, name: "Alice Johnson", score: 85 },
    { id: 2, name: "Bob Smith", score: 92 },
    { id: 3, name: "Charlie Brown", score: 78 },
    { id: 4, name: "David Wilson", score: 96 },
    { id: 5, name: "Emma Davis", score: 88 },
    { id: 6, name: "Frank Miller", score: 72 },
    { id: 7, name: "Grace Taylor", score: 95 },
    { id: 8, name: "Henry Thomas", score: 81 },
    { id: 9, name: "Isabella Moore", score: 90 },
    { id: 10, name: "Jack Anderson", score: 67 },
    { id: 11, name: "Sophia Martin", score: 98 },
    { id: 12, name: "Liam White", score: 76 },
    { id: 13, name: "Olivia Harris", score: 84 },
    { id: 14, name: "Noah Clark", score: 91 },
    { id: 15, name: "Mia Lewis", score: 79 }
];
showTable(students);
function showTable(table)
{
    tableContent = document.querySelector("table");
    tableContent.innerHTML = "";
    tr1 = document.createElement("tr");
    
    idhead = document.createElement("th");
    namehead = document.createElement("th");
    scorehead = document.createElement("th");

    tr1.appendChild(idhead);
    tr1.appendChild(namehead);
    tr1.appendChild(scorehead);
    idhead.textContent = "id";
    namehead.textContent = "name";
    scorehead.textContent = "score";

    tableContent.appendChild(tr1);
    table.forEach((student)=>showStudent(student.id,student.name,student.score));    
}

function showStudent(id,name,score)
{
    
    table = document.querySelector("table");
    tr = document.createElement("tr");
    
    iddata = document.createElement("td");
    namedata = document.createElement("td");
    scoredata = document.createElement("td");

    

    tr.appendChild(iddata);
    tr.appendChild(namedata);
    tr.appendChild(scoredata);
    table.appendChild(tr);

    iddata.textContent = id;
    namedata.textContent = name;
    scoredata.textContent = score;
}

search = document.getElementById("search");
search.addEventListener("input",()=>{
    let searchval = search.value;
    const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(searchval.toLowerCase()));
    showTable(filteredStudents);
})


function sorting()
{
    students.sort((a,b)=>b.score-a.score);
    showTable(students);

}
sortbtn = document.getElementById("sortbtn");
sortbtn.addEventListener("click",sorting);
