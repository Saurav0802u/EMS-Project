const employeeTable=document.getElementById("employeeTable");
const totalEmployee=document.getElementById("totalEmployee");
const totalDepartment=document.getElementById("totalDepartment");
const avgSalary=document.getElementById("avgSalary");
const highSalary=document.getElementById("highSalary");

const developerCount=document.getElementById("developerCount");
const hrCount=document.getElementById("hrCount");
const designerCount=document.getElementById("designerCount");
const marketingCount=document.getElementById("marketingCount");

const search=document.getElementById("search");
const departmentFilter=document.getElementById("departmentFilter");
const sortEmployee=document.getElementById("sortEmployee");
const exportCSV=document.getElementById("exportCSV");
const themeBtn=document.getElementById("themeBtn");

const addEmployee=document.getElementById("addEmployee");
const employeeModal=document.getElementById("employeeModal");
const closeModal=document.getElementById("closeModal");
const saveEmployee=document.getElementById("saveEmployee");

const empName=document.getElementById("empName");
const empEmail=document.getElementById("empEmail");
const empDepartment=document.getElementById("empDepartment");
const empSalary=document.getElementById("empSalary");

const deleteModal=document.getElementById("deleteModal");
const confirmDelete=document.getElementById("confirmDelete");
const cancelDelete=document.getElementById("cancelDelete");

const toast=document.getElementById("toast");

let employees=JSON.parse(localStorage.getItem("employees"))||[
{id:1,name:"Rahul Sharma",email:"rahul@gmail.com",department:"Developer",salary:65000},
{id:2,name:"Aman Verma",email:"aman@gmail.com",department:"HR",salary:42000},
{id:3,name:"Priya Singh",email:"priya@gmail.com",department:"Designer",salary:55000},
{id:4,name:"Rohit Kumar",email:"rohit@gmail.com",department:"Marketing",salary:48000},
{id:5,name:"Neha Gupta",email:"neha@gmail.com",department:"Developer",salary:72000}
];

let editId=null;
let deleteId=null;

function saveLocal(){
localStorage.setItem("employees",JSON.stringify(employees));
}

function showToast(msg){
toast.textContent=msg;
toast.classList.add("show");
setTimeout(()=>{
toast.classList.remove("show");
},2500);
}

function updateDashboard(){

totalEmployee.textContent=employees.length;

const departments=[...new Set(employees.map(emp=>emp.department))];
totalDepartment.textContent=departments.length;

const total=employees.reduce((sum,emp)=>sum+emp.salary,0);
avgSalary.textContent="₹"+(employees.length?Math.round(total/employees.length):0).toLocaleString();

highSalary.textContent="₹"+Math.max(...employees.map(emp=>emp.salary)).toLocaleString();

developerCount.textContent=employees.filter(emp=>emp.department==="Developer").length;
hrCount.textContent=employees.filter(emp=>emp.department==="HR").length;
designerCount.textContent=employees.filter(emp=>emp.department==="Designer").length;
marketingCount.textContent=employees.filter(emp=>emp.department==="Marketing").length;
}

function renderEmployees(data){

employeeTable.innerHTML="";

data.forEach(emp=>{

employeeTable.innerHTML+=`
<tr>
<td>${emp.id}</td>
<td>${emp.name}</td>
<td>${emp.email}</td>
<td><span class="badge ${emp.department.toLowerCase()}">${emp.department}</span></td>
<td>₹${emp.salary.toLocaleString()}</td>
<td>
<button class="action-btn edit" data-id="${emp.id}">
<i class="fa-solid fa-pen"></i>
</button>

<button class="action-btn delete" data-id="${emp.id}">
<i class="fa-solid fa-trash"></i>
</button>
</td>
</tr>
`;

});

updateDashboard();
saveLocal();

}
renderEmployees(employees);

function clearForm(){
empName.value="";
empEmail.value="";
empDepartment.value="";
empSalary.value="";
editId=null;
}

addEmployee.addEventListener("click",()=>{
employeeModal.classList.add("active");
});

closeModal.addEventListener("click",()=>{
employeeModal.classList.remove("active");
clearForm();
});

window.addEventListener("click",(e)=>{
if(e.target===employeeModal){
employeeModal.classList.remove("active");
clearForm();
}
});

saveEmployee.addEventListener("click",()=>{

const name=empName.value.trim();
const email=empEmail.value.trim();
const department=empDepartment.value;
const salary=Number(empSalary.value);

if(name===""||email===""||department===""||salary<=0){
showToast("Fill all fields correctly");
return;
}

if(editId){

const emp=employees.find(e=>e.id===editId);

emp.name=name;
emp.email=email;
emp.department=department;
emp.salary=salary;

showToast("Employee Updated");

}else{

employees.push({
id:employees.length?employees[employees.length-1].id+1:1,
name,
email,
department,
salary
});

showToast("Employee Added");

}

renderEmployees(employees);

employeeModal.classList.remove("active");

clearForm();

});

employeeTable.addEventListener("click",(e)=>{

const editBtn=e.target.closest(".edit");
const deleteBtn=e.target.closest(".delete");

if(editBtn){

const id=Number(editBtn.dataset.id);

const emp=employees.find(emp=>emp.id===id);

editId=id;

empName.value=emp.name;
empEmail.value=emp.email;
empDepartment.value=emp.department;
empSalary.value=emp.salary;

employeeModal.classList.add("active");

}

if(deleteBtn){

deleteId=Number(deleteBtn.dataset.id);

deleteModal.classList.add("active");

}

});

cancelDelete.addEventListener("click",()=>{

deleteModal.classList.remove("active");

});

confirmDelete.addEventListener("click",()=>{

employees=employees.filter(emp=>emp.id!==deleteId);

renderEmployees(employees);

deleteModal.classList.remove("active");

showToast("Employee Deleted");

});
search.addEventListener("input",filterEmployees);

departmentFilter.addEventListener("change",filterEmployees);

sortEmployee.addEventListener("change",filterEmployees);

function filterEmployees(){

let data=[...employees];

const keyword=search.value.toLowerCase();

if(keyword){

data=data.filter(emp=>

emp.name.toLowerCase().includes(keyword)||
emp.email.toLowerCase().includes(keyword)

);

}

if(departmentFilter.value!=="All"){

data=data.filter(emp=>emp.department===departmentFilter.value);

}

switch(sortEmployee.value){

case "az":

data.sort((a,b)=>a.name.localeCompare(b.name));

break;

case "salaryLow":

data.sort((a,b)=>a.salary-b.salary);

break;

case "salaryHigh":

data.sort((a,b)=>b.salary-a.salary);

break;

}

renderEmployees(data);

}

exportCSV.addEventListener("click",()=>{

let csv="ID,Name,Email,Department,Salary\n";

employees.forEach(emp=>{

csv+=`${emp.id},${emp.name},${emp.email},${emp.department},${emp.salary}\n`;

});

const blob=new Blob([csv],{type:"text/csv"});

const link=document.createElement("a");

link.href=URL.createObjectURL(blob);

link.download="employees.csv";

link.click();

showToast("CSV Exported");

});

themeBtn.addEventListener("click",()=>{

document.body.classList.toggle("dark");

if(document.body.classList.contains("dark")){

themeBtn.innerHTML='<i class="fa-solid fa-sun"></i>';

}else{

themeBtn.innerHTML='<i class="fa-solid fa-moon"></i>';

}

localStorage.setItem("theme",document.body.classList.contains("dark"));

});

if(localStorage.getItem("theme")==="true"){

document.body.classList.add("dark");

themeBtn.innerHTML='<i class="fa-solid fa-sun"></i>';

}if(typeof Chart!=="undefined"){

const ctx=document.getElementById("employeeChart");

if(ctx){

new Chart(ctx,{

type:"doughnut",

data:{

labels:["Developer","HR","Designer","Marketing"],

datasets:[{

data:[

employees.filter(emp=>emp.department==="Developer").length,

employees.filter(emp=>emp.department==="HR").length,

employees.filter(emp=>emp.department==="Designer").length,

employees.filter(emp=>emp.department==="Marketing").length

]

}]

},

options:{

responsive:true,

plugins:{

legend:{

position:"bottom"

}

}

}

});

}

}

renderEmployees(employees);

showToast("Employee Management System Loaded");