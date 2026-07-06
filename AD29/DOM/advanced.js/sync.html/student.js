//create an empty array to store student objects
let students = [];
//select the elements
let studenttable = document.getElementById("studenttable");
let addbtn = document.getElementById("addbtn");
let course = document.getElementById("course");


//function to display a students:
function displaystudents(studentlist){
    //remove all old rows before displaying
    studenttable.innerHTML = "";
    //loop through each student in array
    studentlist.foreach(function(student,index){
        studenttable.innerHTML +=`
        <tr>
        <td>${student.name}</td>
        <td>${student.age}</td>
        <td>${student.course}</td>
        <td>
        <button onclick="deletestudent(${index})">delete</button>
        </td>
        `
    });
}
//add students:
addbtn.addEventListener("click",function(){
    //read values from input boxes
    let name = inputname.value.trim();
    let age = inputage.value;
    let course = inputcourse.value.trim()
    //validate
    //check if any fields are empty
    if(name =="" || age == ""|| course ==""){
        alert("please fill all the fields")
        //stop the execution
        return;
    }
    //create a student object and store it in array
    students.push({
        name:name,
        age:age,
        course:course
    });
    displaystudents(students)
    //clear the input boxes
    inputname.value ="";
    inputage.age ="";
    inputcourse.course ="";

});

//delete student
function deletestudent(index){
    //remove one element from the array
    students.splice(index,1);
    //update the display
    displaystudents(students);
}
//searching students
//run whenever user types
inputsearch.addEventListener("keyup",function(){
    //convert search text into lower
    let keyword = inputsearch.value.tolowercase();
    //filter() creates a new array
    //containing only matching students
    let filteredstudents = students.filter(function(student){
        //check whether a student name contains in keyword
        return student.name.tolowercase().includes(keyword)
    });
    //display the results
    displaystudents(filteredstudents);
})

