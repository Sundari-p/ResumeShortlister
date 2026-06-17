const table =
document.getElementById("leadTable");

const totalLeads =
document.getElementById("totalLeads");

const newLeads =
document.getElementById("newLeads");

const contactedLeads =
document.getElementById("contactedLeads");

const convertedLeads =
document.getElementById("convertedLeads");

let allLeads = [];

/* LOAD LEADS */

async function loadLeads(){

try{

const response =
await fetch(
"http://localhost:5000/api/leads"
);

const leads =
await response.json();

allLeads = leads;

table.innerHTML = "";

totalLeads.innerText =
leads.length;

newLeads.innerText =
leads.filter(
l => l.status === "New"
).length;

contactedLeads.innerText =
leads.filter(
l => l.status === "Contacted"
).length;

convertedLeads.innerText =
leads.filter(
l => l.status === "Converted"
).length;

leads.forEach((lead)=>{

let badgeClass = "new";

if(
lead.status === "Contacted"
){
badgeClass = "contacted";
}

if(
lead.status === "Converted"
){
badgeClass = "converted";
}

table.innerHTML += `

<tr>

<td>${lead.name || "N/A"}</td>

<td>${lead.email}</td>

<td>${lead.source}</td>

<td>
${lead.notes || "-"}
</td>

<td>
<span class="badge ${badgeClass}">
${lead.status}
</span>
</td>

<td>

<button
class="edit-btn"
onclick="editLead('${lead._id}')">
Edit </button>

<button
class="delete-btn"
onclick="deleteLead('${lead._id}')">
Delete </button>

</td>

</tr>

`;

});

}catch(err){

console.log(err);

}

}

/* ADD LEAD */

document
.getElementById("leadForm")
.addEventListener(
"submit",

async function(e){

e.preventDefault();

const lead = {

name:
document.getElementById(
"name"
).value,

email:
document.getElementById(
"email"
).value,

phone:
document.getElementById(
"phone"
).value,

source:
document.getElementById(
"source"
).value,

notes:
document.getElementById(
"notes"
).value,

status:"New"

};

try{

await fetch(

"http://localhost:5000/api/leads",

{
method:"POST",

headers:{
"Content-Type":
"application/json"
},

body:JSON.stringify(
lead
)

}

);

this.reset();

closeModal();

loadLeads();

alert(
"Lead Added Successfully"
);

}catch(err){

console.log(err);

}

}
);





/* DELETE */

async function deleteLead(id){

if(
!confirm(
"Delete this lead?"
)
) return;

await fetch(

`http://localhost:5000/api/leads/${id}`,

{
method:"DELETE"
}

);

loadLeads();

}

/* EDIT */

async function editLead(id){

const status =
prompt(
"Enter Status:\nNew\nContacted\nConverted"
);

if(!status) return;

await fetch(

`http://localhost:5000/api/leads/${id}`,

{
method:"PUT",

headers:{
"Content-Type":
"application/json"
},

body:JSON.stringify({
status
})

}

);

loadLeads();

}

/* SEARCH */

function searchLeads(){

const value =
document
.getElementById(
"searchInput"
)
.value
.toLowerCase();

const filtered =
allLeads.filter(

lead =>

lead.name
?.toLowerCase()
.includes(value)

||

lead.email
?.toLowerCase()
.includes(value)

||

lead.source
?.toLowerCase()
.includes(value)

);

table.innerHTML = "";

filtered.forEach((lead)=>{

table.innerHTML += `

<tr>

<td>${lead.name}</td>

<td>${lead.email}</td>

<td>${lead.source}</td>

<td>${lead.status}</td>

<td>

<button
class="edit-btn"
onclick="editLead('${lead._id}')">
Edit </button>

<button
class="delete-btn"
onclick="deleteLead('${lead._id}')">
Delete </button>

</td>

</tr>

`;

});

}

/* MODAL */

function openModal(){

document
.getElementById(
"leadModal"
)
.style.display =
"block";

}

function closeModal(){

document
.getElementById(
"leadModal"
)
.style.display =
"none";

}

/* LOGOUT */

function logout(){

localStorage.removeItem(
"token"
);

window.location.href =
"login.html";

}

loadLeads();
console.log("Dashboard JS Loaded");