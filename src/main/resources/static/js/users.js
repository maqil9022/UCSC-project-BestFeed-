
//validating username in userform
// let userName = document.getElementById("uusername");

// userName.addEventListener("keyup", () => {
//     let uname = userName.value;
//     let pattern = "^[A-Za-z][A-Za-z0-9._]{2,19}$"
//     let regPattern = new RegExp(pattern);


//     if (regPattern.test(uname)) {
//         userName.classList.remove("is-invalid");
//         userName.classList.add("is-valid");
//     } else {
//         userName.classList.remove("is-valid");
//         userName.classList.add("is-invalid");
//     }
// });





// validating password in userForm
// let userPassword = document.getElementById("upassword");

// userPassword.addEventListener("keyup", () => {
//     let userp = userPassword.value;
//     let pattern = "^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@$!%*?&])[A-Za-z\\d@$!%*?&]{8,20}$"
//     let regPattern = new RegExp(pattern);

//     if (regPattern.test(userp)) {
//         userPassword.classList.remove("is-invalid");
//         userPassword.classList.add("is-valid");

//     } else {
//         userPassword.classList.remove("is-valid");
//         userPassword.classList.add("is-invalid");

//     }
// });





// validating re-typing password
let userRePassword = document.getElementById("urepassword");
let userPassword = document.getElementById("upassword");


userRePassword.addEventListener("keyup",()=>{
    let usrpass = userRePassword.value;
    let oldpass = userPassword.value;


    if(usrpass==oldpass){
        userRePassword.classList.remove("is-invalid");
        userRePassword.classList.add("is-valid");
    }else{
        userRePassword.classList.remove("is-valid");
        userRePassword.classList.add("is-invalid");
    }
});



// validating Email
// let userEmail = document.getElementById("uemail");

// userEmail.addEventListener("keyup",()=>{

//     let useremail = userEmail.value;
//     let pattern = "^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$";
//     let regPattern = new RegExp(pattern);


//     if(regPattern.test(useremail)){
//         userEmail.classList.remove("is-invalid");
//         userEmail.classList.add("is-valid");
//     }else{
//         userEmail.classList.remove("is-valid");
//         userEmail.classList.add("is-invalid");
//     }
// });



window.addEventListener("load",()=>{
    refreshTable();
})



// Datatypes
// String-->String,Date,Numbers
// function-->Object,Array,Boolean,String,Date,Numbers


//meken table eka refresh karanawa
const refreshTable = () =>{

users = new Array();

users = [
    { id: 1, Username: "Chamode", Role: "Manager", Status: "Active"},
    { id: 1, Username: "Aaqil", Role: "Cashier", Status: "Inacative"},
    { id: 1, Username: "Mahith", Role: "Store manager", Status: "Active"},
    { id: 1, Username: "Awishka", Role: "Accountant", Status: "Deleted"},
];


let displayPropertyUsers = [
    {dataType:"string",property:"Username"},
    {dataType:"string",property:"Role"},
    {dataType:"string",property:"Status"},
];


let tableBodyElementUsers = document.querySelector("#userTableBody");
fillDataIntoTable(tableBodyElementUsers,users,displayPropertyUsers,refileEmployee,deleteEmployee,printEmployee);


employees = new Array();

employees = [
    { id: 1, name: "Chamode", nic: "200106780803", mobile: "0703436111",email:"maqil9022@gmail.com"},
    { id: 1, name: "Aaqil", nic: "200306300805", mobile: "0717689832",email:"mahith1234@gmail.com"},
    { id: 1, name: "Mahith", nic: "200403400808", mobile: "0714806721",email:"amanthagae@gmail.com"},
    { id: 1, name: "Awishka", nic: "200804500801", mobile: "0753201327",email:"venukaLanks@gmail.com"},
];


let displayPropertyEmployees = [
    {dataType:"string",property:"name"},
    {dataType:"string",property:"nic"},
    {dataType:"string",property:"mobile"},
    {dataType:"string",property:"email"},
];


let tableBodyElementEmployees = document.querySelector("#employeeBody");
fillDataIntoTable(tableBodyElementEmployees,employees,displayPropertyEmployees,refileEmployee,deleteEmployee,printEmployee);

}

//define function for refileemployee employee records
const refileEmployee =(dataOb)=>{

}

//define function for print employee records
const printEmployee =(dataOb)=>{
    
}

//define function for deleete employee records
const deleteEmployee = (dataOb)=>{
    employe = dataOb;
    let userConfirm = window.confirm("are you sure to delete ");

    if(userConfirm){
        let deleteResponse = "ok";
        if(deleteResponse==="ok"){
            window.alert("Delete successfull");
        }else{
            window.alert("Delete not successfull.Has following errors \n"+
                deleteResponse
            );
        }
    }
}



fullnames = new Object();
// validating FullName
let fullnameInp = document.getElementById("textFullName");
fullnameInp.addEventListener("keyup", () => {
    let fname = fullnameInp.value;
    let pattern = "^([A-Z][a-z]{1,20})(\\s[A-Za-z][a-z]{1,20})*$";
    let regPattern = new RegExp(pattern);


    if (fullnameInp == "") {
        fullnameInp.classList.remove("invalid");
        fullnameInp.classList.remove("valid");
        window[object][property] = null;
    } else {
        document.getElementById("container").innerHTML = ""
        if (regPattern.test(fname)) {
            fullnameInp.classList.remove("is-invalid");
            fullnameInp.classList.add("is-valid");
            employee.fullname = fname;

            let nameParts = fname.trim().split(" ");
            fullnames.parts = nameParts;
            console.log(fullnames.parts);
            let select = document.getElementById("container");
            // let myselect = document.createElement("select");
            select.className = "form-select";


            for (const n of nameParts) {
                let option = document.createElement("option"); // create <option>
                option.value = n;  // set the value
                option.text = n;  // set the text shown to user
                select.appendChild(option);   // add to <select>


            }

            //  let container = document.getElementById("container");
            //     container.appendChild(fullnames.parts);
            //     console.log(container);

        } else {
            fullnameInp.classList.remove("is-valid");
            fullnameInp.classList.add("is-invalid");
        }


    }


});