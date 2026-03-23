let data = JSON.parse(localStorage.getItem("missingSkills"));
console.log("Data from storage:", data);
let list = document.getElementById("list");

list.innerHTML = ""; 

if (data && data.length > 0) {
  data.forEach(skill => {
    let li = document.createElement("li");
    li.innerText = skill;
    list.appendChild(li);
  });
} else {
  list.innerHTML = "<li>No missing skills</li>";
}