//READING RESUME
async function analyzeResume() {
  const input = document.getElementById("resumeInput");
  const file = input.files[0];

  if (!file) {
    alert("Upload file first");
    return;
  }

  const text = await file.text();   
  checkResume(text);
}
//CHECKING RESUME
function checkResume(text) {
  const keywords = ["communication",
  "basic computer knowledge",
  "problem solving",
  "time management",
  "teamwork",
  "html",
  "css",
  "javascript",
  "react.js",
  "node.js",
  "express.js",
  "mongodb",
  "git",
  "github",
  "api handling",
  "logical thinking",
  "debugging",
  "attention to detail",
  "adaptability",
  "quick learning",
  "leadership",
  "creativity",
  "work ethic",
  "ui/ux basics",
  "project development",
  "presentation skills"];

  let score = 0;
  let missingskills = [];
  keywords.forEach(word => {
    if (text.toLowerCase().includes(word)) {
      score++;
    }else {
      missingskills.push(word);
    }
  });
   localStorage.setItem("missingSkills", JSON.stringify(missingskills));
  let result = "Score: " + score + "/" + keywords.length + "<br>";

  if (score <= 13) {
    result += "Add more technical skills!";
  } else {
    result += "**Good resume**";
  }

  document.getElementById("result").innerHTML = result;
}
//feedback page
 
  const feedback = document.getElementById("feedback");
 feedback.addEventListener("click",function(){
  window.location.href="feedback.html";
 });
 
//RECOMMENDATION PAGE

const userSkills = [
  "communication",
  "basic computer knowledge",
  "problem solving",
  "time management",
  "teamwork",
  "html",
  "css",
  "javascript",
  "react.js",
  "node.js",
  "express.js",
  "mongodb",
  "git",
  "github",
  "api handling",
  "logical thinking",
  "debugging",
  "attention to detail",
  "adaptability",
  "quick learning",
  "leadership",
  "creativity",
  "work ethic",
  "ui/ux basics",
  "project development",
  "presentation skills"
];

localStorage.setItem("skills", JSON.stringify(userSkills));

 const recommendations = document.getElementById("jobrole");
  recommendations.addEventListener("click",function(){
    window.location.href="recommendation.html";
     });

const ai = document.getElementById("ai");
ai.addEventListener("click",function(){
  window.location.href="softskills.html";
})


const end = document.getElementById("end");
end.addEventListener("click",function(){
  window.location.href="end.html";
});