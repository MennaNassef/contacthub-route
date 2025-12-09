var nameInput = document.getElementById("nameInput");
var phoneInput = document.getElementById("phoneInput");
var emailInput = document.getElementById("emailInput");
var addressInput = document.getElementById("addressInput");
var groupInput = document.getElementById("groupInput");
var notesInput = document.getElementById("notesInput");
var favoriteInput = document.getElementById("favoriteInput");
var emergencyInput = document.getElementById("emergencyInput");
var heartIcon 
var startIcon


var checked=""
// var menna="Menna mohamed reda nader"
// console.log(name.split(" ")[0][0] +name.split(" ")[name.split(" ").length-1][0]);
// console.log(menna.split(" ")[menna.split(" ").length-1][0] );

// console.log(menna.split(" ").length);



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
    favorite: favoriteInput.checked,
    emergency: emergencyInput.checked,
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
  favoriteInput.checked = newContactArr[indexOfcontact].favorite;
  emergencyInput.checked = newContactArr[indexOfcontact].emergency;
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
      if(newContactArr[i].emergency == true){
   heartIcon="fa-solid fa-heart-pulse"
   checked=`<p class="emrg d-flex align-items-center gap-1"><span><i class="fa-solid fa-heart-pulse "></i></span><span>Emergency</span></p>
    `
  }
  else{
   heartIcon="fa-regular fa-heart"
   checked=""
  }
  if(newContactArr[i].favorite == true){
   startIcon="fa-solid fa-star"

  }
  else{
   startIcon="fa-regular fa-star"

  }
      document.getElementById("items").innerHTML += `

            <div class="col-lg-6 col-md-6 col-sm-12">
              <div class="contact-info">
                <div class="p-3 pb-0">
                  <div class="d-flex align-items-center gap-3">
                    <div class="position-relative" >

                      <div class="name-icon d-flex align-items-center justify-content-center">
                        ${newContactArr[i].name.split(" ")[0][0] +newContactArr[i].name.split(" ")[newContactArr[i].name.split(" ").length-1][0]}
                      </div>
                        <div class="position-absolute addStarIcon">
                        
                        </div>
                      <div class="addHeartIcon position-absolute">
                      
                      </div>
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
                      
                      <p class="${newContactArr[i].group.toLowerCase()}">
                      ${newContactArr[i].group}</p>
                      ${checked}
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
                    
                    <div class="d-flex align-items-center justify-content-center star addStar">
                      <i class="${startIcon}"></i>
                    </div>
                    <div class="d-flex align-items-center justify-content-center heart-pulse addheart" >
                      <i class="${heartIcon}" ></i>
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
  deleteEmergency(indexOfcontact)
  deleteFavorite(indexOfcontact)
}


var addHeartItem=document.querySelectorAll(".addheart")
var addHeartIcon=document.querySelectorAll(".addHeartIcon")
for (let i = 0; i < addHeartItem.length; i++) {
  
  addHeartItem[i].addEventListener("click",function(e){
  if(newContactArr[i].emergency == false){
    addemergency(i)
    
    newContactArr[i].emergency =true;
    e.target.classList.remove("fa-regular" ,"fa-heart")
    e.target.classList.add("fa-solid","fa-heart-pulse")
    addHeartIcon[i].innerHTML=`
    <div class="item-heart  d-flex align-items-center justify-content-center">
                      <i class="fa-solid fa-heart-pulse fa-2xs"></i>
                      </div>`
  }
  else if(newContactArr[i].emergency ==true){
    deleteEmergency(i)
    addHeartIcon[i].innerHTML=""
    newContactArr[i].emergency = false;
    e.target.classList.remove("fa-solid","fa-heart-pulse")
    e.target.classList.add("fa-regular" ,"fa-heart")
  }
    localStorage.setItem("newContactArr", JSON.stringify(newContactArr));
  
})}

var emergencyArr = JSON.parse(localStorage.getItem("emergencyArr")) ?? [];
displayEmergency()

function addemergency(indexOfcontact) {
newContactArr[indexOfcontact].fav = true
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
  }
  document.getElementById("emergencynum").innerHTML = emergencyArr.length
}

function displayEmergency() {
  document.getElementById("emergency").innerHTML = "";
  for (var i = 0; i < emergencyArr.length; i++) {
    document.getElementById("emergency").innerHTML += `
<div class="d-flex emergency-info flex-column justify-content-center">
                <div class="d-flex align-items-center justify-content-between ">
                  <div class="d-flex align-items-center gap-3">
                    <div class="emergency-name d-flex align-items-center justify-content-center">
                      ${emergencyArr[i].emname.split(" ")[0][0] +emergencyArr[i].emname.split(" ")[emergencyArr[i].emname.split(" ").length-1][0]}
                    </div>
                    <div class="">
                      <h2>
                        ${emergencyArr[i].emname}
                      </h2>
                      <p>${emergencyArr[i].emPhone}</p>

                    </div>
                  </div>

                  <div class="d-flex align-items-center gap-3">
                  
                    <div class="d-flex align-items-center justify-content-center phone">
                    <i class="fa-solid fa-phone  fa-2xs"></i>
                    </div>
                    
                  </div>
                </div>


              </div>`
  }
  emergencyCheck()

}
function emergencyCheck() {
  if (emergencyArr.length == 0) {
    document.getElementById("emergency").innerHTML = `
              <p class="text-center p-5">No emergency contacts</p>
`
  }
}

function deleteEmergency(indexOfcontact) {
  emergencyArr.splice(indexOfcontact, 1);

  displayEmergency();

  document.getElementById("emergencynum").innerHTML = emergencyArr.length

  localStorage.setItem("emergencyArr", JSON.stringify(emergencyArr));

}

var addstarItem=document.querySelectorAll(".addStar")
var addStarIcon=document.querySelectorAll(".addStarIcon")
for (let i = 0; i < addstarItem.length; i++) {
  
  addstarItem[i].addEventListener("click",function(e){
  if(newContactArr[i].favorite == false){
    addFavorite(i)
    e.target.classList.remove("fa-regular","fa-star")
        e.target.classList.add("fa-solid","fa-star")
    newContactArr[i].favorite =true;
    addStarIcon[i].innerHTML =
    `<div class=" d-flex align-items-center justify-content-center item-star ">
      <i class="fa-solid fa-star fa-2xs"></i>              
    </div>
    `;
  }
  else if(newContactArr[i].favorite ==true){
    newContactArr[i].favorite = false;
    addStarIcon[i].innerHTML =""

    // e.target.classList.add("d-none")
    deleteFavorite(i)
    e.target.classList.remove("fa-solid","fa-star")
        e.target.classList.add("fa-regular" ,"fa-star")
  }
  localStorage.setItem("newContactArr", JSON.stringify(newContactArr));
  
})
}


var favoriteArr = JSON.parse(localStorage.getItem("favoriteArr")) ?? [];
displayFavorite()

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

  }
  
  document.getElementById("favoritenum").innerHTML = favoriteArr.length

}

function displayFavorite() {
  console.log(favoriteArr.length);
  
    
    document.getElementById("favorite").innerHTML = ""

  for (var i = 0; i < favoriteArr.length; i++) {
    document.getElementById("favorite").innerHTML += `
<div class="d-flex favorite-info flex-column justify-content-center p-2">
                <div class="d-flex align-items-center justify-content-between ">
                  <div class="d-flex align-items-center gap-3">
                    <div class="favorite-name d-flex align-items-center justify-content-center">
                    ${favoriteArr[i].favoname.split(" ")[0][0] +favoriteArr[i].favoname.split(" ")[favoriteArr[i].favoname.split(" ").length-1][0]}

                    </div>
                    <div class="">
                      <h2>
                        ${favoriteArr[i].favoname}
                      </h2>
                      <p>${favoriteArr[i].favoPhone}</p>

                    </div>
                  </div>
                <div class="d-flex align-items-center gap-3">
                  
                  <div class="d-flex align-items-center justify-content-center phone">
                    <i class="fa-solid fa-phone  fa-2xs"></i>
                  </div>
                </div></div>


              </div>`
  }
  favoriteCheck()
}
function favoriteCheck() {
  if (favoriteArr.length == 0) {
    document.getElementById("favorite").innerHTML = `
    <p class="text-center p-4">No favorites yet</p>
`
  }
}

function deleteFavorite(indexOfcontact) {
  favoriteArr.splice(indexOfcontact, 1);
  // document.getElementById("addStarIcon").style.display="none"
  displayFavorite();

  document.getElementById("favoritenum").innerHTML = emergencyArr.length

  localStorage.setItem("favoriteArr", JSON.stringify(favoriteArr));

}

document.getElementById("favoritenum").innerHTML = favoriteArr.length

document.getElementById("emergencynum").innerHTML = emergencyArr.length



