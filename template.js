  // for service cards 
  let serviceArr = JSON.parse(localStorage.getItem("serviceArrKey"))
  let projectsArr = JSON.parse(localStorage.getItem("projectArrKey"))
  let skillArr = JSON.parse(localStorage.getItem("skillArrKey"))
for(var i=0;i<serviceArr.length;i++){
  let serviceRow = document.getElementById("serviceRowS")
serviceRow.innerHTML += `
      <div class="col col-xl-3 col-lg-3 col-md-3 col-sm-6 col-12 mb-3">
      <div class="card text-center" data-aos="zoom-out">
        <h3>${serviceArr[i].title}</h3>
        <p>${serviceArr[i].description}</p>
      </div>
      </div>`
}

// for skills cards 
for(var i=0;i<skillArr.length;i++){
document.getElementById("skillRow").innerHTML += `
 <div class="col col-xl-3 col-lg-3 col-md-3 col-sm-6 col-12 mb-3">
      <div class="card text-center" data-aos="zoom-out">
        <h3>${skillArr[i].title}</h3>
        <p>${skillArr[i].level}</p>
      </div>
      </div>`
}

// for project cards 
for(var i=0;i<projectsArr.length;i++){
document.getElementById("projectRow").innerHTML += `
       <div class="col col-xl-4 col-lg-4 col-md-4 col-sm-6 col-12 mb-3 p-3">
      <div class="card text-center" data-aos="zoom-out">
        <img src="https://www.interviewbit.com/blog/wp-content/uploads/2022/01/Web-Development-Projects-1-2048x1001.png" alt="">
        <h3>${projectsArr[i].title}</h3>
        <p>${projectsArr[i].description}</p>
        <button><a href="${projectsArr[i].link}">Live Demo!</a></button>
      </div>
      </div>`
}




// assigning data 

  // username 
  console.log( document.getElementById("userNameHero"))
  let userName = localStorage.getItem("nameKey")
  document.getElementById("navName").innerText = userName
  document.getElementById("navName").style.fontWeight = "bold";
   document.getElementById("userNameHero").innerText =  userName

// profession 
let profession = localStorage.getItem("professionKey");
document.getElementById("professionAbout").innerText = profession;
document.getElementById("professionHero").innerText = profession;
document.getElementById("professionSubAbout").innerText = profession;

// about section 
document.getElementById("aboutPara").innerText = localStorage.getItem("aboutParaKey");

// contact section
document.getElementById("emailPara").innerText = localStorage.getItem("emailKey");
document.getElementById("address").innerText =  localStorage.getItem("locationKey");
document.getElementById("phoneNum").innerText =  localStorage.getItem("numKey");
// window.location.href = "template1.html"
// footer section 
document.getElementById("footerPara").innerText = localStorage.getItem("footerKey");
document.getElementById("gitIcon").href = localStorage.getItem("githubLinkKey");
document.getElementById("ytIcon").href = localStorage.getItem("youtubeLinkKey")
document.getElementById("linkedinIcon").href = localStorage.getItem("linkedinLinkKey")

