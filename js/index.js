var Name = document.getElementById("Name");
var PhoneNumber = document.getElementById("PhoneNumber");
var EmailAddress = document.getElementById("EmailAddress");
var Address = document.getElementById("Address");
var Group = document.getElementById("Group");
var Notes = document.getElementById("Notes");
var currentIndex;
var FormList = []
var EmergencyList = []
var emptystate = document.getElementById("emptystate");
var displaycard = document.getElementById("displaycard");
var invalidName = document.getElementById("invalid-name")
var invalidPhone = document.getElementById("invalid-phone")
var invalidEmail = document.getElementById("invalid-email")



if(localStorage.getItem("list")){
    FormList = JSON.parse(localStorage.getItem("list"));
    displayContact(FormList);
    DisplayFav();
    DisplayEmr();
}


function updateDisplayState() {
    if(FormList.length > 0){
        emptystate.classList.add("d-none");
        displaycard.classList.remove("d-none");
    } else {
        emptystate.classList.remove("d-none");
        displaycard.classList.add("d-none");
    }
}

updateDisplayState();

function displayForm(){
    var form = document.getElementById("form");
    form.classList.remove("d-none")
}

function CloseForm() {
    clearForm()
    form.classList.add("d-none")
    invalidName.classList.add("d-none");
    invalidPhone.classList.add("d-none")
    invalidEmail.classList.add("d-none")
    clearForm()
}

function clearForm(){
    Name.value=''
    PhoneNumber.value=''
    EmailAddress.value= ''
    Address.value= ''
    Group.value= ''
    Notes.value= ''
    document.getElementById("Fav").checked = false;
    document.getElementById("Emr").checked = false;
}



function total() {
    document.getElementById("total").innerHTML = FormList.length;
    document.getElementById("total2").innerHTML = FormList.length;
}
total();



function TotalEmg() {
    var count = 0;
    for (var i = 0; i < FormList.length; i++) {
        if (FormList[i].emergency === true) {
            count++;
        }
    }
    document.getElementById("TotalEmg").innerHTML = count;
}
TotalEmg();


function TotalFav() {
    var count = 0;
    for (var i = 0; i < FormList.length; i++) {
        if (FormList[i].favorites === true) {
            count++;
        }
    }
    document.getElementById("TotalFav").innerHTML = count;
}
TotalFav();











function addForm(){
    var form ={
    name: Name.value,
    PhoneNumber : PhoneNumber.value,
    Email : EmailAddress.value,
    Address : Address.value,
    Group : Group.value,
    Notes : Notes.value,
    favorite: document.getElementById("Fav").checked,
    emergency: document.getElementById("Emr").checked 
}


if(Name.value === "" && PhoneNumber.value === "" && EmailAddress.value === "" ){
    Swal.fire({
        title: "Missing Name",
        text: "Please enter a name for the contact!",
        icon: "error"
        });
}
else if (ValidateName() === false) {
        Swal.fire({
            title: "Invalid Name",
            text: "Please enter a valid name",
            icon: "error"
        });
        return;
}
else if(ValidatePhone() === false){
    Swal.fire({
            title: "Invalid Phone",
            text: "Please enter a valid Egyptian phone number (e.g., 01012345678 or +201012345678)",
            icon: "error"
        });
        return;
}
else if(ValidateEmail() === false){
    Swal.fire({
            title: "Invalid Email",
            text: "Please enter a valid email address",
            icon: "error"
        });
        return;
}

else{

FormList.push(form);
    localStorage.setItem("list", JSON.stringify(FormList));

    displayContact(FormList);
    DisplayFav();
    DisplayEmr(); 
    clearForm();
    CloseForm();
    total();
    updateDisplayState();

    Swal.fire({
        icon: "success",
        title: "Added!",
        text: "Contact has been added successfully.",
        showConfirmButton: false,
        timer: 1500
    });

    displayContact(FormList)
    clearForm()
    TotalEmg()
    TotalFav()
}



}



Name.addEventListener("input", ValidateName);
PhoneNumber.addEventListener("input", ValidatePhone);
EmailAddress.addEventListener("input", ValidateEmail);

function ValidateName(){
    var invalidName = document.getElementById("invalid-name")
    var regex = /^[a-z A-Z]{2,50}$/
    if (Name.value === "") {
        invalidName.classList.add("d-none");
        return false;

    } else if (regex.test(Name.value) === false) {
        invalidName.classList.remove("d-none");
        return false;

    } else {
        invalidName.classList.add("d-none");
        return true;
    }
}

function ValidatePhone(){
    var invalidPhone = document.getElementById("invalid-phone")
    var regex = /^01[0 1 2 5][0-9]{8}$/
    if(PhoneNumber.value===""){
        invalidPhone.classList.add("d-none")
        return false;
    }
    else if (regex.test(PhoneNumber.value) === false) {
        invalidPhone.classList.remove("d-none");
        return false;
    } else {
        invalidPhone.classList.add("d-none");
        return true;
    }
}

function ValidateEmail(){
    var invalidEmail = document.getElementById("invalid-email")
    var regex = /^((?!\.)[\w\-_.]*[^.])(@\w+)(\.\w+(\.\w+)?[^.\W])$/
    if(EmailAddress.value===""){
        invalidEmail.classList.add("d-none")
        return false;
    }
    else if (regex.test(EmailAddress.value) === false) {
        invalidEmail.classList.remove("d-none");
        return false;
    } else {
        invalidEmail.classList.add("d-none");
        return true;
    }
}



function displayContact(list){
    var cartona = "";
    for (let i = 0; i < list.length; i++) {
        cartona += `
        <div class="col-lg-6 ">
            <div class="card contact-card rounded-4">
                <div class="d-flex p-3  align-items-center gap-3">
                        <div class="avatar">
                            ${list[i].name.charAt(0).toUpperCase()}
                        </div>
                        <div id="stardis" class="star-pos d-none">
                            <i class="fa-solid fa-star star"></i>
                        </div>
                        <div id="heartdis" class="heart-pos d-none">
                            <i class="fa-solid  fa-heart-pulse"></i>
                        </div>
                    <div>
                        <h6 class="mb-1 fw-bold">${list[i].name}</h6>
                        <div class="text-muted small d-flex align-items-center ">
                            <div class="icon-box icon-phone me-2">
                                <i class="fa-solid fa-phone "></i>
                            </div>
                            <div>
                                <span>${list[i].PhoneNumber}</span>
                            </div>
                        </div>
                    </div>
                </div>
                <div class=" d-flex align-items-center gap-2 px-3 ">
                    <div class="icon-box icon-mail">
                        <i class="fa-solid fa-envelope"></i>
                    </div>
                    <span class="small">${list[i].Email}</span>
                </div>
                <div class="my-2  d-flex align-items-center gap-2 px-3 ">
                    <div class="icon-box icon-call">
                        <i class="fa-solid fa-location-dot"></i>
                    </div>
                    <span class="small">${list[i].Address}</span>
                    
                    
                </div>
                <div class="gap-2 px-3 mb-2 ">
                    <div id="Emg-card" class="Emr-box d-none">
                        <i class="fa-solid  fa-heart-pulse"></i>
                        <span>Emergency</span>
                    </div>
                </div>
                <div class="border-top ">
                    <div class="my-2 d-flex justify-content-between align-items-center px-3  ">
                        <div class="d-flex gap-2">
                            <a href="tel:${list[i].PhoneNumber}" class="icon-box icon-call text-decoration-none">
                                <i class="fa-solid fa-phone"></i>
                            </a>
                            <a href="mailto:${list[i].Email}" class="icon-box icon-mail text-decoration-none">
                                <i class="fa-solid fa-envelope"></i>
                            </a>
                        </div>
                        <div>
                                <button id="regularStar" class="btn p-0  action-icons border-0" onclick="FavoritesBtn(${i})"> 
                                    <i class="fa-regular fa-star"></i>
                                </button>
                                <button id="solidStar" class="btn p-0  d-none star border-0" onclick="FavoritesBtn(${i})"> 
                                    <i class="fa-solid fa-star star"></i>
                                </button>
                                <button id="regular" class="btn p-0   border-0 action-icons " onclick="EmergencyBtn(${i})">
                                    <i class="fa-regular  fa-heart "></i>
                                </button>
                                <button id="solid" class="btn p-0  d-none heart border-0" onclick="EmergencyBtn(${i})">
                                    <i class="fa-solid  fa-heart-pulse"></i>
                                </button>
                                <button  class="btn p-0  pen border-0 action-icons" onclick="updateCard(${i})">
                                    <i class="fa-solid fa-pen "></i>
                                </button>
                                <button  class="btn p-0  trash border-0 action-icons" onclick="deleteCrd(${i})">
                                    <i class="fa-solid fa-trash "></i>
                                </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>`

    }

    document.getElementById("displaycard").innerHTML = cartona;
    DisplayFav()
    DisplayEmr()
}



function FavoritesBtn(index){
    var favorites = document.getElementById("favorites");
    FormList[index].favorites = !FormList[index].favorites;
    localStorage.setItem("list", JSON.stringify(FormList));
    displayContact(FormList);
}

function DisplayFav(index){
    var FavoritesList = [];
    var nofavorites = document.getElementById("nofavorites");
    var favorites = document.getElementById("favorites");
    var regularStar = document.getElementById("regularStar");
    var solidStar = document.getElementById("solidStar");
    var stardis = document.getElementById("stardis")
    for (var i = 0; i < FormList.length; i++) {
        if (FormList[i].favorites) {
            FavoritesList.push(FormList[i]);
            solidStar.classList.remove("d-none");
            regularStar.classList.add("d-none");
            stardis.classList.remove("d-none")
        }
        else{
            solidStar.classList.add("d-none");
            regularStar.classList.remove("d-none");
            stardis.classList.add("d-none")
        }
}
    var cartona = "";
    for(let i = 0; i < FormList.length; i++){
        if(FavoritesList[i]){
            cartona += `
            <div class="d-flex align-items-center justify-content-between contact-card2 p-2 m-2 Favorites-item ">
                <div class="d-flex align-items-center gap-3 ">
                    <div class="avatar">${FormList[i].name.charAt(0).toUpperCase()}</div>
                    <div>
                        <h5 class="name">${FormList[i].name}</h5>
                        <span class="phone">${FormList[i].PhoneNumber}</span>
                    </div>
                </div>
                <a href="tel:${FormList[i].PhoneNumber}" class="icon-box icon-call hov-icon text-decoration-none">
                    <i class="fa-solid fa-phone"></i>
                </a>
            </div>
            `;
        }
    }

    document.getElementById("favorites").innerHTML = cartona;
    if(cartona.length > 0){
        favorites.classList.remove("d-none");
        nofavorites.classList.add("d-none");
    } else {
        favorites.classList.add("d-none");
        nofavorites.classList.remove("d-none");
    }
    TotalFav()

}



function EmergencyBtn(index) {
    var emergency = document.getElementById("emergency");
    FormList[index].emergency = !FormList[index].emergency;
    localStorage.setItem("list", JSON.stringify(FormList));
    displayContact(FormList);
}

function DisplayEmr(index){
    var EmergencyList = [];
    var noemergency = document.getElementById("noemergency");
    var emergency = document.getElementById("emergency");
    var regular = document.getElementById("regular");
    var solid = document.getElementById("solid");
    var EmgCard = document.getElementById("Emg-card") 
    var heartdis = document.getElementById("heartdis")
    for (var i = 0; i < FormList.length; i++) {
            if (FormList[i].emergency) {
                EmergencyList.push(FormList[i])
                solid.classList.remove("d-none")
                regular.classList.add("d-none")
                EmgCard.classList.remove("d-none")
                heartdis.classList.remove("d-none")
            }
            else{
                solid.classList.add("d-none");
                regular.classList.remove("d-none")
                EmgCard.classList.add("d-none")
                heartdis.classList.add("d-none")
            }
    }

    var cartona = "";
    for(let i = 0; i < FormList.length; i++){
        if(EmergencyList[i]){
            cartona += `
            <div class="d-flex align-items-center justify-content-between contact-card2 p-2 m-2 emergency-item ">
                <div class="d-flex align-items-center gap-3">
                    <div class="avatar">${FormList[i].name.charAt(0).toUpperCase()}</div>
                    <div>
                        <h5 class="name">${FormList[i].name}</h5>
                        <span class="phone">${FormList[i].PhoneNumber}</span>
                    </div>
                </div>
                <a href="tel:${FormList[i].PhoneNumber}" class="icon-box icon-call2  hov-icon2 text-decoration-none">
                    <i class="fa-solid fa-phone"></i>
                </a>
            </div>
            `;
        }
    }

    document.getElementById("emergency").innerHTML = cartona;

    if(cartona.length > 0){
        emergency.classList.remove("d-none");
        noemergency.classList.add("d-none");
    } else {
        emergency.classList.add("d-none");
        noemergency.classList.remove("d-none");
    }
    TotalEmg()
}



function deleteCrd(index) {
    Swal.fire({
        title: "Delete Contact?",
        text: "Are you sure you want to delete Ahmed Elsayed? This action cannot be undone.",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, delete it!"
    }).then((result) => {
        if (result.isConfirmed) {
            FormList.splice(index, 1);
            localStorage.setItem("list", JSON.stringify(FormList));
            displayContact(FormList);
            updateDisplayState();
            total();
            Swal.fire({
                title: "Deleted!",
                text: "Your file has been deleted.",
                icon: "success"
            });
        }
    });
    document.getElementById("displaycard").classList.remove("d-none");
    TotalEmg()
    TotalFav()
}


function  updateCard(index) {
    displayForm()
    currentIndex = index;
    Name.value= FormList[index].name
    PhoneNumber.value= FormList[index].PhoneNumber
    EmailAddress.value=  FormList[index].Email
    Address.value=  FormList[index].Address
    Group.value=  FormList[index].Group
    Notes.value=  FormList[index].Notes
    document.getElementById("Fav").checked = FormList[index].favorites;
    document.getElementById("Emr").checked = FormList[index].emergency;
    var updform = document.getElementById("updform")
    var addform = document.getElementById("addform")
    addform.classList.add("d-none")
    updform.classList.remove("d-none")
    displayContact(FormList)
    TotalEmg()
    TotalFav()
}


function updForm() {
    var form ={
    name: Name.value,
    PhoneNumber : PhoneNumber.value,
    Email : EmailAddress.value,
    Address : Address.value,
    Group : Group.value,
    Notes : Notes.value,
    favorites: document.getElementById("Fav").checked,
    emergency: document.getElementById("Emr").checked
    }
    FormList.splice(currentIndex,1,form)
    displayContact(FormList)
    localStorage.setItem("list" , JSON.stringify(FormList))
    var updform = document.getElementById("updform")
    var addform = document.getElementById("addform")
    addform.classList.remove("d-none")
    updform.classList.add("d-none")
    clearForm()
    CloseForm()
    Swal.fire({
    icon: "success",
    title: "Updated !",
    text: "Contact has been added successfully.",
    showConfirmButton: false,
    timer: 1500
});
}



function searchContact(searchTerm) {
    var foundedform = [];

    for (var i = 0; i < FormList.length; i++) {
        var Name = FormList[i].name.toLowerCase();
        var Phone = FormList[i].PhoneNumber;
        var Email = FormList[i].Email.toLowerCase();

        if (
            Name.includes(searchTerm.toLowerCase()) ||
            Phone.includes(searchTerm) ||
            Email.includes(searchTerm.toLowerCase())
        ) {
            foundedform.push(FormList[i]);
        }
    
    }

    displayContact(foundedform);
}















