var nameInput = document.getElementById("nameInput");
var phoneInput = document.getElementById("phoneInput");
var emailInput = document.getElementById("emailInput");
var addressInput = document.getElementById("addressInput");
var groupInput = document.getElementById("groupInput");
var notesInput = document.getElementById("notesInput");
var favoriteInput = document.getElementById("favoriteInput");
var emergencyInput = document.getElementById("emergencyInput");


// var newContactArr=[]
var newContactArr = JSON.parse(localStorage.getItem("newContactArr")) ?? [];
var index = -1;
dispalyProducts();

nameInput.addEventListener("input", function () {
  var regexName = /^[a-zA-Z]{3,}( [a-zA-Z]{3,})*$/
  if (regexName.test(nameInput.value) == false && nameInput.value !== '') {
    document.getElementById("validName").innerHTML = `
    <p class="text-red error">
                  Name should contain only letters and spaces (2-50 characters)
                </p>`

  }
  else {
    document.getElementById("validName").innerHTML = ""
  }
})

phoneInput.addEventListener("input", function () {
  var regexPhone = /^01[0125][0-9]{8}$/
  if (regexPhone.test(phoneInput.value) == false && phoneInput.value !== '') {
    document.getElementById("validNum").innerHTML = `
    <p class="text-red error">Please enter a valid Egyptian phone number</p>
`

  }
  else {
    document.getElementById("validNum").innerHTML = ""
  }
})

emailInput.addEventListener("input", function () {
  var regexEmail = /^[a-zA-Z0-9_.]+@[a-zA-Z0-9]+\.[a-zA-Z]{3,5}$/
  if (regexEmail.test(emailInput.value) == false && emailInput.value !== '') {
    document.getElementById("validEmail").innerHTML = `
    <p class="text-red error">
                  Please enter a valid email address
                </p>`

  }
  else {
    document.getElementById("validEmail").innerHTML = ""
  }
})



document.getElementById("total").innerHTML = newContactArr.length
function addNewContact() {

  var info = {
    name: nameInput.value,
    phone: phoneInput.value,
    email: emailInput.value,
    address: addressInput.value,

    group: groupInput.value,
    notes: notesInput.value,

    favorite: favoriteInput.value,
    emergency: emergencyInput.value,
  };


  if (index === -1) {
    newContactArr.push(info);
  } else {
    newContactArr[index] = info;
    index = -1;
  }



  document.getElementById("total").innerHTML = newContactArr.length

  localStorage.setItem("newContactArr", JSON.stringify(newContactArr));
  dispalyProducts();
  if (favoriteInput.checked) {
    addFavorite(newContactArr.length - 1)

  }

  if (emergencyInput.checked) {
    addemergency(newContactArr.length - 1)
    //   document.getElementById("addemergencyinput").innerHTML+=`
    //     <p class="emrg d-flex align-items-center gap-1"><span><i class="fa-solid fa-heart-pulse "></i></span><span>Emergency</span></p>
    // `
  }
  document.getElementById("favoritenum").innerHTML = favoriteArr.length

document.getElementById("emergencynum").innerHTML = emergencyArr.length
  restInput();

}
function updateInfo(indexOfcontact) {
  index = indexOfcontact;
  nameInput.value = newContactArr[indexOfcontact].name;
  phoneInput.value = newContactArr[indexOfcontact].phone;
  emailInput.value = newContactArr[indexOfcontact].email;
  addressInput.value = newContactArr[indexOfcontact].address;
  groupInput.value = newContactArr[indexOfcontact].group;
  notesInput.value = newContactArr[indexOfcontact].notes;
  favoriteInput.value = newContactArr[indexOfcontact].favorite;
  emergencyInput.value = newContactArr[indexOfcontact].emergency;
}
function restInput() {
  nameInput.value = "";
  phoneInput.value = "";
  emailInput.value = "";
  addressInput.value = "";
  groupInput.value = "";
  notesInput.value = "";
  favoriteInput.value = "";
  emergencyInput.value = "";
}

function dispalyProducts() {
  var searchInput = document.getElementById("searchInput").value;
  var searchNum = 0;
  document.getElementById("items").innerHTML = "";
  for (var i = 0; i < newContactArr.length; i++) {
    if (newContactArr[i].name.toLowerCase().includes(searchInput.toLowerCase())) {
      document.getElementById("items").innerHTML += `

            <div class="col-lg-6 col-md-6 col-sm-12">
              <div class="contact-info">
                <div class="p-3 pb-0">
                  <div class="d-flex align-items-center gap-3">
                    <div class="position-relative">

                      <div class="name-icon d-flex align-items-center justify-content-center">
                        MN
                      </div>
                      <div class="item-star position-absolute d-flex align-items-center justify-content-center"><i
                          class="fa-solid fa-star fa-2xs"></i></div>
                      <div class="item-heart position-absolute d-flex align-items-center justify-content-center"><i
                          class="fa-solid fa-heart-pulse fa-2xs"></i></div>
                    </div>

                    <div class="item-header">
                      <h2>
                        ${newContactArr[i].name}
                      </h2>
                      <div class="d-flex align-items-center gap-2">
                        <div class="d-flex align-items-center justify-content-center phone-icon"><i
                            class="fa-solid fa-phone  fa-2xs"></i></div>
                        <div class="phone">${newContactArr[i].phone}</div>
                      </div>
                    </div>
                  </div>
                </div>
                <div class="p-3 pb-0 info">
                  <div class="d-flex align-items-center gap-2">
                    <div class="email-icon d-flex align-items-center justify-content-center"><i
                        class="fa-solid fa-envelope fa-2xs"></i> </div>
                    <p>${newContactArr[i].email}
                    </p>
                  </div>
                  <div class="d-flex align-items-center gap-2">
                    <div class="location-icon d-flex align-items-center justify-content-center"><i
                        class="fa-solid fa-location-dot fa-2xs"></i></div>
                    <p>${newContactArr[i].address}</p>
                  </div>
                    <div class="d-flex gap-2 groupAndEmrg" id=addemergencyinput>
                      
                      <p class="${newContactArr[i].group.toLowerCase()}">${newContactArr[i].group
        }</p>

                    </div>
                </div>

                <div class="d-flex icons justify-content-between">
                  <div class="d-flex justify-content-center gap-2">
                    <div class="d-flex align-items-center justify-content-center phone">
                      <i class="fa-solid fa-phone "></i>
                    </div>
                    <div class="email d-flex align-items-center justify-content-center">
                      <i class="fa-solid fa-envelope"></i>
                    </div>
                  </div>
                  <div class="d-flex justify-content-center justify-content-center gap-2">
                    
                    <div class="d-flex align-items-center justify-content-center star">
                      <i class="fa-solid fa-star " onclick="addFavorite(${i})"></i>
                    </div>
                    <div class="d-flex align-items-center justify-content-center heart-pulse" id="addheartitem">
                      
                      <i class="fa-regular fa-heart" onclick="addemergency(${i})"></i>
                    </div>
                    <div class="d-flex align-items-center justify-content-center pen">
                      <i class="fa-solid fa-pen" onclick="updateInfo(${i})" data-bs-toggle="modal" data-bs-target="#staticBackdrop"></i>
                    </div>
                    <div class="d-flex align-items-center justify-content-center trash">
                      <i class="fa-solid fa-trash " onclick="deleteInfo(${i})"></i>
                    </div>
                  </div>

                </div>
              </div>
            </div>       
            `;
      searchNum += 1;
    }
  }
  if (searchNum == 0) {
    document.getElementById("items").innerHTML += `
            <div class="d-flex justify-content-center align-items-center not-fond-icon">
              <i class="fa-regular fa-address-book"></i>
            </div>
            <div class="d-flex justify-content-center align-items-center flex-column">
                <h5>No contacts found</h5>
                <p>Click "Add Contact" to get started</p>
            </div>
            `;
  }
}

function deleteInfo(indexOfcontact) {
  newContactArr.splice(indexOfcontact, 1);
  dispalyProducts();
  document.getElementById("total").innerHTML = newContactArr.length

  localStorage.setItem("newContactArr", JSON.stringify(newContactArr));
}









































var emergencyArr = JSON.parse(localStorage.getItem("emergencyArr")) ?? [];
displayEmergency()

if (emergencyArr.length == 0) {
  document.getElementById("emergency").innerHTML = `
              <p class="text-center p-5">No emergency contacts</p>
`
}
function addemergency(indexOfcontact) {

  var emInfo = {
    emname: newContactArr[indexOfcontact].name,
    emPhone: newContactArr[indexOfcontact].phone
  }
  emergencyArr.push(emInfo)
  localStorage.setItem("emergencyArr", JSON.stringify(emergencyArr));
  if (emergencyArr.length == 0) {
    document.getElementById("emergency").innerHTML = `
              <p class="text-center p-5">No emergency contacts</p>
`
  }
  else {
    document.getElementById("emergency").innerHTML = ""
    displayEmergency()

    // document.getElementById("emergency").innerHTML+=`
    // <div class="d-flex emergency-info flex-column justify-content-center">
    //                 <div class="d-flex align-items-center justify-content-between ">
    //                   <div class="d-flex align-items-center gap-3 ">
    //                     <div class="emergency-name d-flex align-items-center justify-content-center">
    //                       MN
    //                     </div>
    //                     <div class="">
    //                       <h2>
    //                         ${newContactArr[indexOfcontact].name}
    //                       </h2>
    //                       <p>${newContactArr[indexOfcontact].phone}</p>

    //                     </div>
    //                   </div>

    //                   <div class="d-flex align-items-center justify-content-center phone">
    //                     <i class="fa-solid fa-phone  fa-2xs"></i>
    //                   </div>
    //                 </div>


    //               </div>`
  }

document.getElementById("emergencynum").innerHTML = emergencyArr.length
}

function displayEmergency() {
  for (var i = 0; i < emergencyArr.length; i++) {
    document.getElementById("emergency").innerHTML += `
<div class="d-flex emergency-info flex-column justify-content-center">
                <div class="d-flex align-items-center justify-content-between ">
                  <div class="d-flex align-items-center gap-3">
                    <div class="emergency-name d-flex align-items-center justify-content-center">
                      MN
                    </div>
                    <div class="">
                      <h2>
                        ${emergencyArr[i].emname}
                      </h2>
                      <p>${emergencyArr[i].emPhone}</p>

                    </div>
                  </div>

                  <div class="d-flex align-items-center justify-content-center phone">
                    <i class="fa-solid fa-phone  fa-2xs"></i>
                  </div>
                </div>


              </div>`
  }

}







var favoriteArr = JSON.parse(localStorage.getItem("favoriteArr")) ?? [];
displayFavorite()
console.log(favoriteArr.length);

if (favoriteArr.length == 0) {
  document.getElementById("favorite").innerHTML = `
    <p class="text-center p-4">No favorites yet</p>

`
}

function addFavorite(indexOfcontact) {

  var favoInfo = {
    favoname: newContactArr[indexOfcontact].name,
    favoPhone: newContactArr[indexOfcontact].phone
  }
  favoriteArr.push(favoInfo)
  localStorage.setItem("favoriteArr", JSON.stringify(favoriteArr));


  if (favoriteArr.length == 0) {
    document.getElementById("favorite").innerHTML = `
    <p class="text-center p-4">No favorites yet</p>
`
  }
  else {
    document.getElementById("favorite").innerHTML = ""
    displayFavorite()
//     document.getElementById("favorite").innerHTML += `
// <div class="d-flex favorite-info flex-column justify-content-center p-2">
//                 <div class="d-flex align-items-center justify-content-between ">
//                   <div class="d-flex align-items-center gap-3">
//                     <div class="favorite-name d-flex align-items-center justify-content-center">
//                       MN
//                     </div>
//                     <div class="">
//                       <h2>
//                         ${newContactArr[indexOfcontact].name}
//                       </h2>
//                       <p>${newContactArr[indexOfcontact].phone}</p>

//                     </div>
//                   </div>

//                   <div class="d-flex align-items-center justify-content-center phone">
//                     <i class="fa-solid fa-phone  fa-2xs"></i>
//                   </div>
//                 </div>


//               </div>`
  }
document.getElementById("favoritenum").innerHTML = favoriteArr.length

}

function displayFavorite() {
  console.log(favoriteArr.length);

  for (var i = 0; i < favoriteArr.length; i++) {
    document.getElementById("favorite").innerHTML += `
<div class="d-flex favorite-info flex-column justify-content-center p-2">
                <div class="d-flex align-items-center justify-content-between ">
                  <div class="d-flex align-items-center gap-3">
                    <div class="favorite-name d-flex align-items-center justify-content-center">
                      MN
                    </div>
                    <div class="">
                      <h2>
                        ${favoriteArr[i].favoname}
                      </h2>
                      <p>${favoriteArr[i].favoPhone}</p>

                    </div>
                  </div>

                  <div class="d-flex align-items-center justify-content-center phone">
                    <i class="fa-solid fa-phone  fa-2xs"></i>
                  </div>
                </div>


              </div>`
  }

}

document.getElementById("favoritenum").innerHTML = favoriteArr.length

document.getElementById("emergencynum").innerHTML = emergencyArr.length

