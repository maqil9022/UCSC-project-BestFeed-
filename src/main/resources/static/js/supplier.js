

window.addEventListener("load", () => {
    refreshTable();

    refreshSupplierForm();
})


//meken table eka refresh karanawa
const refreshTable = () => {

    // fetch real supplier records from the backend instead of hardcoded mock data
    suppliers = getAjaxGetRequest("/supplier/alldata");


    let displayPropertySuppliers = [
        { dataType: "string", property: "companyname" },
        { dataType: "string", property: "contactpersonname" },
        { dataType: "string", property: "supplieremail" },
        { dataType: "string", property: "suppliercontact" }
    ];


    let tableBodyElementSuplliers = document.querySelector("#supplierTable");
    fillDataIntoTable(tableBodyElementSuplliers, suppliers, displayPropertySuppliers, refileSupplier, deleteSupplier, printSupplier);


}

let bankSelectElement = document.querySelector("#bankName");





//define function for refileemployee employee records
const refileSupplier = (dataOb) => {


    supplier = JSON.parse(JSON.stringify(dataOb));
    oldsupplier = JSON.parse(JSON.stringify(dataOb));



    $("#supplierForm").modal("show");


    // fullname
    scname.value = supplier.companyname;

    // contact person name
    contactPersonNameInp.value = supplier.contactpersonname;

    // contact person number
    scnumber.value = supplier.suppliercontact;

    // company Email
    scemail.value = supplier.supplieremail;

    // company telephone
    sctelephone.value = supplier.companytelephone;

    // Bank name
    bankName.value = supplier.bankname;

    // bank acc number
    sbankno.value = supplier.bankaccountnumber;

    // bank acc holder
    sbankholder.value = supplier.bankaccnameholder;

    // Bank branch
    sbankbranch.value = supplier.bankbranch;

    // business registration number
    scregistration.value = supplier.businessregistrationnumber;

    //button show
    submit.style.display = "none";
    update.style.display = "block";

}

//define function for print supplier records
const printSupplier = (dataOb) => {
    supplier = dataOb




    // fullname
    companyName.innerText = supplier.companyname;

    // contact person name
    companyPersonName.innerText = supplier.contactpersonname;

    // contact person number
    companyPersonNumber.innerText = supplier.suppliercontact;

    // company Email
    cmompanyEmail.innerText = supplier.supplieremail;

    // company telephone
    companyTelephone.innerText = supplier.companytelephone;

    // Bank name
    bankNaame.innerText = supplier.bankname;

    // bank acc number
    bankAccNumber.innerText = supplier.bankaccountnumber;

    // bank acc holder
    bankAccHolder.innerText = supplier.bankaccnameholder;

    // Bank branch
    bankBranch.innerText = supplier.bankbranch;

    // business registration number
    businessRegistration.innerText = supplier.businessregistrationnumber;

    //open modal

    const myModalAlternative = new bootstrap.Modal('#modalSupplierPrint')
    myModalAlternative.show();

}

//define function for print

const printSupplierButton = () => {

    let newWindow = window.open();

    newWindow.document.writeln('<head><title>BEST FEED | Supplier Details </title>' +
        '<link rel="stylesheet" href="../resources/bootstrap-5.2.3/css/bootstrap.min.css"></head>'
        + '<h2>Print Supplier ' + supplier.companyname + '</h2>'

        + '<table class="table table-bordered table-striped" id="printEmployeeTable">'
        + ' <tr>'
        + '<th> Company Name         :</th>'
        + '<td id="companyName">' + supplier.companyname + '</td>'
        + '</tr>'
        + '<tr>'
        + '<th> Contact Person Name  : </th>'
        + '<td id="companyPersonName">'+ supplier.contactpersonname +'</td>'
        + '</tr>'
        + '<tr>'
        + '<th> Contact Person number: </th>'
        + '<td id="companyPersonNumber">'+ supplier.suppliercontact +'</td>'
        + '</tr>'
        + '<tr>'
        + '<th> Compnay Email :      :</th>'
        + '<td id="cmompanyEmail">'+ supplier.supplieremail +'</td>'
        + '</tr>'
        + '<tr>'
        + '<th> Company Telephone</th>'
        + '<td id="companyTelephone">'+ supplier.companytelephone +'</td>'
        + '</tr>'
        + '<tr>'
        + '<th> Bank Name</th>'
        + '<td id="bankNaame">'+ supplier.bankname +'</td>'
        + '</tr>'
        + '<tr>'
        + '<th> Bank Account Number</th>'
        + '<td id="bankAccNumber">'+ supplier.bankaccountnumber +'</td>'
        + '</tr>'
        + '<tr>'
        + '<th> Bank Account Name Holder</th>'
        + '<td id="bankAccHolder">'+ supplier.bankaccnameholder +'</td>'
        + '</tr>'
        + '<tr>'
        + '<th> Bank Branch</th>'
        + '<td id="bankBranch">'+ supplier.bankbranch +'</td>'
        + '</tr>'
        + '<tr>'
        + '<th> Business Registration</th>'
        + '<td id="businessRegistration">'+ supplier.businessregistrationnumber +'</td>'
        + '</tr>'
        + '</table>'
        + printSupplierTable.outerHtml
    );

    //data load wela print option eka enna time ekak gnnwa
    setInterval(() => {
        newWindow.stop();
        newWindow.print();
        newWindow.close();
    }, 250);
}

//define function for deleete supplier records
const deleteSupplier = (dataOb) => {
    supplier = dataOb;
    let userConfirm = window.confirm("are you sure to delete " + supplier.companyname);

    if (userConfirm) {
        let deleteResponse = "ok";

                    
            $.ajax({
            url:"/supplier/delete",
            type:"DELETE",
            contentType:"application/json",
            data: JSON.stringify(supplier),
            async:false,
            success: function(data){
                console.log("success: ", data);
                deleteResponse = data;
            },
            error:function (xhr,status,error){
                console.log(xhr);
                console.log(status);
                console.log(error);
                deleteResponse = status;
            }
            });
        if (deleteResponse === "ok") {

            window.alert("Delete successfull");
            refreshTable();
        } else {
            window.alert("Delete not successfull.Has following errors \n" +
                deleteResponse
            );
        }
    }
}


// define function for check errors
const checkSupplierErrors = () => {

    let errors = "";
    // check all required element
    if (supplier.companyname == null) {
        errors = errors + "Enter company Name\n";
    }
    if (supplier.contactpersonname == null) {
        errors = errors + "Enter Valid Contact Person Name\n";
    }
    if (supplier.suppliercontact == null) {
        errors = errors + "Enter valid Contact Number\n";
    }
    // if (supplier.supplieremail == null) {
    //     errors = errors + "Enter Valid Email\n";
    // }
    // if (supplier.companytelephone == null) {
    //     errors = errors + "Enter valid Telephone Number\n";
    // }
    //  if (supplier.bankname == null) {
    //     errors = errors + "Select valid Bank Name\n";
    //  }
    // if (supplier.bankaccountnumber == null) {
    //     errors = errors + "Enter valid Bank Account Number\n";
    // }
    // if (supplier.bankaccnameholder == null) {
    //     errors = errors + "Enter valid Account Holder Name\n";
    // }
    // if (supplier.bankbranch == null) {
    //     errors = errors + "Enter valid Bank Branch\n";
    // }
    // if (supplier.businessregistrationnumber == null) {
    //     errors = errors + "Enter valid Business Registration\n";
    // }
    return errors;
}

//define function for save suppliers
const buttonSupplierSubmit = () => {

    //need to check required element has valid value
    let errors = checkSupplierErrors();
    if (errors == "") {

        //get User confirmation
        let userConfirm = window.confirm("Are you sure to submit following Supplier Details..? \n" + "Fullname : " + supplier.companyname );

        if (userConfirm) {
            let saveResponse = sendDataFromAjaxRequest("/supplier/insert","POST",supplier);
            if (saveResponse == "ok") {

                window.alert("Save is Sucessfull...!");

                //window.location.reload(); //for browser refresh(it's not a good option.full browser is refresh)

                //refresh form area
                refreshSupplierForm();

                //call table refresh function data save(best option)
                refreshTable();

            } else {
                window.alert("Save Not Successfull.Has following errors \n" + saveResponse);
                refreshTable();

            }

        }
    }
    else {
        window.alert("Form has following erros \n" + errors)
    }

}




// defining a fuction to see updates or changes in supplier form

const checkSupplierUpdates = () => {
    let updates = "";


    if (supplier.companyname != oldsupplier.companyname) {
        updates = updates + "fullname is changed\n";
    }

    if (supplier.contactpersonname != oldsupplier.contactpersonname) {
        updates = updates + "Contact person name is changed\n";
    }

    if (supplier.suppliercontact != oldsupplier.suppliercontact) {
        updates = updates + "Contact person Phone Number is changed\n";
    }

    if (supplier.supplieremail != oldsupplier.supplieremail) {
        updates = updates + "Email is changed\n";
    }

    if (supplier.companytelephone != oldsupplier.companytelephone) {
        updates = updates + "Company Telephone is changed\n";
    }

    if (supplier.bankname != oldsupplier.bankname) {
        updates = updates + "Bank Name is changed\n";
    }

    if (supplier.bankaccountnumber != oldsupplier.bankaccountnumber) {
        updates = updates + "Bank Account Number is changed\n";
    }

    if (supplier.bankaccnameholder != oldsupplier.bankaccnameholder) {
        updates = updates + "Account Holder Name is changed\n";
    }

    if (supplier.bankbranch != oldsupplier.bankbranch) {
        updates = updates + "Bank Branch is changed\n";
    }

    if (supplier.businessregistrationnumber != oldsupplier.businessregistrationnumber) {
        updates = updates + "Business Registration is changed\n";
    }

    return updates;
}


//define function for update employee
const updateSupplier = () => {

    let formErrors = checkSupplierErrors();

    if (formErrors == "") {
        let updates = checkSupplierUpdates();
        if (updates == "") {
            window.alert("Form hasn't any changes..!");
        } else {
            let userConfirm = window.confirm("Form has following changes..\n" + updates + " \n Are you sure to apply above changes..?");

            if (userConfirm) {
                let saveResponse = "OK";
                if (saveResponse === "OK") {
                    let updateResponse = sendDataFromAjaxRequest("/supplier/update","put",supplier);
                    window.alert("Update Sucessfully...!");

                    //window.location.reload(); //for browser refresh(it's not a good option.full browser is refresh)

                    //refresh form area
                    refreshSupplierForm();

                    //call table refresh function data save(best option)
                    refreshTable();

                } else {
                    window.alert("Update Not Successfully.has following errors \n" + saveResponse);
                }

            }
        }
    } else {
        window.alert("Form has following errors \n" + formErrors);
    }
}


//define function for refresh employee form
const refreshSupplierForm = () => {

    supplierForm.reset(); //static ewa refresh wenwa


    //button show
    submit.style.display = "block";
    update.style.display = "none";

    //create new object
    supplier = new Object();


}



// Fill the card with supplier data
const fillDataIntoSupplierCard = (dataOb) => {

    supplier = JSON.parse(JSON.stringify(dataOb));
    // supplier = dataOb;


    // fullname
    document.getElementById("companyName").innerHTML = supplier.companyname;

    // contact person name
    document.getElementById("supplierName").innerHTML = supplier.contactpersonname;
    supplierName.value = supplier.contactPersonName;

    // company Email
    document.getElementById("supplierEmail").innerHTML = supplier.supplieremail;
    supplierEmail.value = supplier.companyEmail;

    // contact person number
    document.getElementById("supplierContact").innerHTML = supplier.suppliercontact;
    supplierContact.value = supplier.contactPersonNumber;

    // company telephone
    document.getElementById("companyContacts").innerHTML = supplier.companytelephone;
    companyContacts.value = supplier.companyTelephone;

    // Bank name
    document.getElementById("bankNamee").innerHTML = supplier.bankname;
    bankNamee.value = supplier.bankName;

    // bank acc number
    document.getElementById("bankAccNo").innerHTML = supplier.bankaccountnumber;
    bankAccNo.value = supplier.bankAccNumber;

    // bank acc holder
    document.getElementById("bankAccHolder").innerHTML = supplier.bankaccnameholder;
    bankAccHolder.value = supplier.bankAccHolder;

    // Bank branch
    document.getElementById("branch").innerHTML = supplier.bankbranch;
    branch.value = supplier.bankBranch;

    // business registration number
    document.getElementById("businessReg").innerHTML = supplier.businessregistrationnumber;
    businessReg.value = supplier.businessReg;




}

let banks = [{ id: 1, name: "HNB" }, { id: 2, name: "Sampath Bank" }, { id: 3, name: "BOC" }];

//call common function to add banks to add into supplier Form
fillDataIntoSelect(bankSelectElement,"Select Bank...!", banks, 'name');
