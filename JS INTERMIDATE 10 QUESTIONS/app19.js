// // Q19. Job Application Tracker
// // Ek job application tracking system banao.
// // User ye information add kare:
// // • Company Name
// // • Job Position
// // • Application Date
// // • Status (Applied, Interview, Rejected, Selected)

// var jobPosition = document.getElementById('jobPosition');
// var applicationDate = document.getElementById('applicationDate');
// var status = document.getElementById('status');
// var applicationContainer = document.getElementById('applicationContainer');


// function addApplication() {
//     var application = {
//         company: companyName.value,
//         position: jobPosition.value,
//         date: applicationDate.value,
//         status: status.value
//     };
//     var applications = JSON.parse(localStorage.getItem('applications'));
// if (applications == null) {
//     applications = [];
// }

// applications.push(application)
// localStorage.setItem('applications', JSON.stringify(applications))
// companyName.value = "";
// jobPosition.value = "";
// applicationDate.value = "";
// status.value = "";

// renderApplications()
    
// }


// function renderApplications(){
//     var getApplication  = JSON.parse(localStorage.getItem('applications'));
//     applicationContainer.innerHTML = ""
//     if(getApplication !==  null){
//        for (var i = 0; i < getApplication.length; i++) {
//     var uiCard = `
//         <div class="card">
//             <h3>${getApplication[i].company}</h3>
//             <p>Position: ${getApplication[i].position}</p>
//             <p>Date: ${getApplication[i].date}</p>
//             <p>Status: ${getApplication[i].status}</p>
//         </div>
// <select onchange="updateStatus(${i}, this.value)">
//     <option value="Applied">Applied</option>
//     <option value="Interview">Interview</option>
//     <option value="Rejected">Rejected</option>
//     <option value="Selected">Selected</option>
// </select>
//     `;

//     applicationContainer.innerHTML += uiCard;
// }
//     }
    
// }
// function updateStatus(index, newStatus) {
//     var applications = JSON.parse(localStorage.getItem('applications'));
//     applications[index].status = newStatus;
//     localStorage.setItem('applications', JSON.stringify(applications));
//     renderApplications();
// }




// renderApplications();