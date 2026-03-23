// Get skills from localStorage
const userSkills = JSON.parse(localStorage.getItem("skills")) || [];

// Job database
const jobs = [
  { title: "Frontend Developer", skills: ["html", "css", "javascript", "react.js", "ui/ux basics"] },
  { title: "Backend Developer", skills: ["node.js", "express.js", "mongodb", "api handling"] },
  { title: "Full Stack Developer", skills: ["html", "css", "javascript", "react.js", "node.js", "mongodb"] },
  { title: "Software Engineer", skills: ["problem solving", "debugging", "logical thinking"] },
  { title: "UI/UX Designer", skills: ["ui/ux basics", "creativity"] }
];

// Get the list element
const jobList = document.getElementById("jobList");

// Recommend and print jobs
jobs.forEach(job => {
  let match = job.skills.filter(skill => userSkills.includes(skill));
  const li = document.createElement("li");
  li.textContent = `${job.title} (Match: ${match})`;
  jobList.appendChild(li);
});