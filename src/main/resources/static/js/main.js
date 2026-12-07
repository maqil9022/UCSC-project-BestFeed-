
// define function for get data form request


const getAjaxGetRequest = (url)=>{

    let response = [];
    $.ajax({
        url:url,
        type:"GET",
        dataType:"json",
        async:false,
        success: function(data){
            console.log("success: ", data);
            response = data;
        },
        error:function (xhr,status,error){
            console.log(xhr);
            console.log(status);
            console.log(error);
        }
    })

    return response;
}


// Define function for send data from ajax request
const sendDataFromAjaxRequest = (url,method,object) =>{
    let response = "";
    $.ajax({
        url:url,
        type:method,
        contentType:"application/json",
        data: JSON.stringify(object),
        async:false,
        success: function(data){
            console.log("success: ", data);
            response = data;
        },
        error:function (xhr,status,error){
            console.log(xhr);
            console.log(status);
            console.log(error);
            response = status;
        }
    });
    return response;
}


/* When the user clicks on the button,
toggle between hiding and showing the dropdown content */
function dropFunction() {
  document.getElementById("myDropdown").classList.toggle("show");
}

// Close the dropdown menu if the user clicks outside of it
window.onclick = function (event) {
  if (!event.target.matches('.dropbtn')) {
    var dropdowns = document.getElementsByClassName("dropdown-content");
    var i;
    for (i = 0; i < dropdowns.length; i++) {
      var openDropdown = dropdowns[i];
      if (openDropdown.classList.contains('show')) {
        openDropdown.classList.remove('show');
      }
    }
  }
}




// creating object for userForm

let user = new Object;
user.username = null;
user.password = null;
user.re_password = null;
user.email = null;

// creating object and prperties
let employee = new Object;
employee.fullname = null;
employee.nic = null;
employee.address = null;
employee.mobile = null;
employee.email = null;
employee.callingName = null;



// creating supplier
let supplier = new Object;
supplier.companyname = null;
supplier.contactpersonname = null;
supplier.suppliercontact = null;
supplier.supplieremail = null;
supplier.companytelephone = null;
supplier.bankname = null;
supplier.bankaccountnumber = null;
supplier.bankaccnameholder = null;
supplier.bankbranch = null;
supplier.businessregistrationnumber = null;

//creating purchase order
let purchaseorder = new Object;
purchaseorder.selectedsuppliername = null;
purchaseorder.selecteditems = null;
purchaseorder.selectedquantity = null;
purchaseorder.expected_date = null;
purchaseorder.po_number = null;


//creating item object
let items = new Object;
items.category = null;
items.name = null;
items.reorderpoint = null;
items.reorderquantity = null;

//creating object for inventory
let inventory = new Object;
inventory.category = null;
inventory.name = null;
inventory.Quanity = null;
inventory.expiry_date = null;

// Validating users form using a common validator

const validateInputs = (elementid, pattern, object, property) => {

  let commonelementvalue = elementid.value;
  let regPattern = new RegExp(pattern);


  if (commonelementvalue === "") {
    elementid.classList.remove("is-valid");
    elementid.classList.remove("is-invalid");
    window[object][property] = null;

  } else if (regPattern.test(commonelementvalue)) {
    elementid.classList.add("is-valid");
    elementid.classList.remove("is-invalid");
    window[object][property] = commonelementvalue;

  } else {

    elementid.classList.remove("is-valid");
    elementid.classList.add("is-invalid");
    window[object][property] = null;
  }



};




// table ekta data fill karanna 
const fillDataIntoTable = (tableBodyElement, dataList, displayProperty, refileFunction, deleteFunction, printFunction, buttonVisibility = true) => {
  tableBodyElement.innerHTML = "";

  dataList.forEach((dataOb, index) => {
    let tr = document.createElement("tr");

    let tdno = document.createElement("td");
    tdno.innerText = parseInt(index) + 1;
    tr.appendChild(tdno);


    displayProperty.forEach(displayProperty => {
      let td = document.createElement("td");
      if (displayProperty.dataType === "string") {
        td.innerText = dataOb[displayProperty.property];
      }

      if (displayProperty.dataType === "function") {
        td.innerHTML = displayProperty.property(dataOb);
      }

      tr.appendChild(td);
    })

    let tdaction = document.createElement("td");

    let buttonedit = document.createElement("button");
    buttonedit.innerHTML = '<i class="fa-solid fa-file-pen"></i>';
    buttonedit.className = "btn btn-sm btn-outline-dark fw-bold"
    tdaction.appendChild(buttonedit);
    buttonedit.onclick = () => {
      refileFunction(dataOb);
    }



    let buttondelete = document.createElement("button");
    buttondelete.innerHTML = '<i class="fa-solid fa-trash"></i>';
    buttondelete.className = "btn btn-sm btn-outline-danger fw-bold m-1"
    tdaction.appendChild(buttondelete);
    buttondelete.onclick = () => {
      deleteFunction(dataOb);
      // refresh the whole table
      // window.location.reload();
      // refreshthe table

    }


    let buttonprint = document.createElement("button");
    buttonprint.innerHTML = '<i class="fa-solid fa-print"></i>';
    buttonprint.className = "btn btn-sm btn-outline-primary fw-bold";
    tdaction.appendChild(buttonprint);
    // tr.appendChild(tdaction);
    buttonprint.onclick = () => {
      console.log("print", dataOb);
      printFunction(dataOb);
    }


    if (buttonVisibility) {
      tr.appendChild(tdaction);
    }

    tr.addEventListener("click", () => {
      
      fillDataIntoSupplierCard(dataOb);


    });

    tableBodyElement.appendChild(tr);
  });

}



//define function for fill data into select element

const fillDataIntoSelect = (element, message, dataList, property) => {
  element.innerHTML = "";

  //generate option
  let option = document.createElement("option");
  option.selected = "selected";
  option.disabled = "disabled";
  option.value = "";
  option.innerText = message;
  element.appendChild(option);


  dataList.forEach(dataOb => {
    let option = document.createElement("option");
    option.value = JSON.stringify(dataOb);
    option.innerText = dataOb[property];
    element.appendChild(option);
  });
}


//meka common funtion ekk table search karanna
const setupTableSearch = (searchSelector, getDataList, displayProperty, renderCallback) => {
  const searchInput = document.querySelector(searchSelector);
  if (!searchInput) return;

  searchInput.addEventListener("input", () => {
    const query = searchInput.value.trim().toLowerCase();
    const dataList = getDataList() || [];

    if (!query) {
      renderCallback(dataList);
      return;
    }

    const filtered = dataList.filter((dataOb) =>
      displayProperty.some((col) => {
        try {
          const rawValue =
            col.dataType === "function"
              ? col.property(dataOb)
              : dataOb[col.property];

          return String(rawValue ?? "").toLowerCase().includes(query);
        } catch {
          return false;
        }
      })
    );

    renderCallback(filtered);
  });
};