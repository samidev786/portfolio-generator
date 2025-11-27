  const websiteTitleInput = document.getElementById('websiteTitleInput');
  const ProfessionInput = document.getElementById('ProfessionInput');
  const aboutContentInput = document.getElementById('aboutContentInput');
  const contactEmailInput = document.getElementById('contactEmailInput');
  const contactPhoneInput = document.getElementById('contactPhoneInput');
  const contactLocationInput = document.getElementById('contactLocationInput');
  const numServices = document.getElementById('numServices');
  const numSkills = document.getElementById('numSkills');
  const numProjects = document.getElementById('numProjects');
  const footerTextInput = document.getElementById('footerTextInput');
  const githubInput = document.getElementById("githubInput")
  const linkedinInput = document.getElementById("linkedinInput")
  const youtubeInput = document.getElementById("youtubeInput")

  // declaring variable for main web content 
  let webTitle = "";
  let webTagline = "";
  let heroH = "";
  let heroPara = "";
  let aboutPara = "";

  let userEmail = "";
  let userNum = "";
  let userLocation = "";
  let footerText = "";
  let userName = "";
  let profession = "";
  let profilePhoto = "";
  let profileSrc = ""
  let githubLink = "";
  let linkedinLink = "";
  let youtubeLink = ""

// for showing dynamic options for services skills and projects after first form submits 
let firstContainerDiv = document.getElementById("first-container");
let secondContainer = document.getElementById("second-container");

// declaring arrays for storing data 
let serviceArr = [];
let skillArr = [];
let projectsArr = [];

// track count of service skill and project inputs 
let serviceCount = 0;
let skillCount = 0;
let projectCount = 0;

function submitFunc(e){
  e.preventDefault();
  firstContainerDiv.style.display = "none";
  for(let i=0;i<parseInt(numServices.value);i++){
 secondContainer.innerHTML += `
 <div class="section-card" style="">
    <h3>Service ${i+1}</h3>
    <label>Service Title</label>
    <input type="text" placeholder="Enter service title" class='serviceTitleInputClass'>
    <label>Service Description</label>
    <textarea placeholder="Describe the service" class='serviceDescInputClass'></textarea>
  </div>
`
serviceCount++
}
for(let i=0; i<parseInt(numProjects.value); i++){
 secondContainer.innerHTML += `
<div class="section-card"  style="">
    <h3>Project ${i+1}</h3>
    <label>Project Title</label>
    <input type="text" placeholder="Enter project title" class='projectTitleInputClass'>

    <label>Project Description</label>
    <textarea placeholder="Describe the project" class='projectDescInputClass'></textarea>

    <label>Live Link (optional)</label>
    <input type="text" placeholder="https://" class='projectLinkInputClass'>
  </div>
`;
projectCount++
}
for(let i=0; i<parseInt(numSkills.value); i++){
 secondContainer.innerHTML += `
 <div class="section-card"  style="">
    <h3>Skill ${i+1}</h3>
    <label>Skill Name</label>
    <input type="text" placeholder="Enter skill name" class='skillTitleInputClass'>

    <label>Skill Level (%)</label>
    <input type="number" placeholder="E.g. 90" min="0" max="100" class='skillLevelInputClass'>
  </div>
`;
skillCount++
}
if(secondContainer.innerHTML != ""){
  secondContainer.innerHTML += `<button type="submit">Generate Portfolio Website</button>`
}

}

function secondSubmitFunc(e){
e.preventDefault();
let projectTitleInputs = document.querySelectorAll(".projectTitleInputClass");
let projectDescInputs = document.querySelectorAll(".projectDescInputClass");
let projectLinkInputs = document.querySelectorAll(".projectLinkInputClass");
let serviceTitleInputs = document.querySelectorAll(".serviceTitleInputClass");
let serviceDescInputs  = document.querySelectorAll(".serviceDescInputClass");
let skillTitleInputs = document.querySelectorAll(".skillTitleInputClass");
let skillLevelInputs = document.querySelectorAll(".skillLevelInputClass");
// loop for collecting services data
for(let i=0;i<serviceCount;i++){
serviceArr.push({
  title: `${serviceTitleInputs[i].value}`,
  description:`${serviceDescInputs[i].value}`
})
}
// loop for collecting project data
for(let i=0;i<projectCount;i++){
projectsArr.push({
  title: `${projectTitleInputs[i].value}`,
  description: `${projectDescInputs[i].value}`,
  link: `${projectLinkInputs[i].value}`
})
}
// loop for collecting skill data 
for(let i=0;i<skillCount;i++){
  skillArr.push({
    title:`${skillTitleInputs[i].value}`,
    level: `${skillLevelInputs[i].value}`
  })
  
}
// document.getElementById("firstFormContainer").style.display = "none";
fetchData();
}

let madeContactForm = false;

function fetchData() {
  webTitle = websiteTitleInput.value;
  webTagline = ProfessionInput.value;
  aboutPara = aboutContentInput.value;
  userEmail = contactEmailInput.value;
  userNum = contactPhoneInput.value;
  userLocation = contactLocationInput.value;
  userName = document.getElementById("userNameInput").value;
  profession = document.getElementById("ProfessionInput").value;
  footerText = document.getElementById("footerTextInput").value;
  githubLink = githubInput.value;
  youtubeLink = youtubeInput.value;
  linkedinLink = linkedinInput.value;
  sendData()
}

function sendData(){
  localStorage.setItem("webTitleKey",webTitle)
  localStorage.setItem("webTaglineKey",webTagline)
  localStorage.setItem("aboutParaKey",aboutPara)
  localStorage.setItem("emailKey",userEmail)
  localStorage.setItem("locationKey",userLocation)
  localStorage.setItem("numKey",userNum)
  localStorage.setItem("nameKey",userName)
  localStorage.setItem("professionKey",profession)
  localStorage.setItem("serviceArrKey",JSON.stringify(serviceArr))
  localStorage.setItem("projectArrKey",JSON.stringify(projectsArr))
  localStorage.setItem("skillArrKey",JSON.stringify(skillArr))
  localStorage.setItem("githubLinkKey",githubLink)
  localStorage.setItem("youtubeLinkKey",youtubeLink)
  localStorage.setItem("linkedinLinkKey",linkedinLink)
  localStorage.setItem("footerKey",footerText)
  alert("sended")
  location.href = "template1.html"
  
}


// Achievement! We have collected all data from user till here
// now we will make the website template for user  

