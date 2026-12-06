window.addEventListener("load", () => {
    refreshTable();
})


//meken table eka refresh karanawa
const refreshTable = () => {


    // fetch real item records from the backend 
    list = getAjaxGetRequest("/item/alldata");

    let displayPropertyLists = [
        { dataType: "string", property: "name" },
        { dataType: "string", property: "category" },
        { dataType: "string", property: "reorderpoint" },
        { dataType: "string", property: "reorderquantity" }
    ];


    let tableBodyElementlist = document.querySelector("#tableList");
    fillDataIntoTable(tableBodyElementlist, list, displayPropertyLists, refileItem, deleteItem, printItem);



}

//define function for refileemployee employee records
const refileItem = (dataOb) => {


    items = JSON.parse(JSON.stringify(dataOb));
    olditem = JSON.parse(JSON.stringify(dataOb));



    $("#modaladditem").modal("show");

    selectItemCategory.value = items.category;
    itemname.value = items.name;
    itemReorder.value = items.reorderpoint;
    itemquantity.value = items.reorderquantity;


    //button show
    submit.style.display = "none";
    update.style.display = "block";

}

//define function for print employee records
const printItem = (dataOb) => {

}

//define function for deleete employee records
const deleteItem = (dataOb) => {
    item = dataOb;
    let userConfirm = window.confirm("are you sure to delete ");

    if (userConfirm) {
        let deleteResponse = "ok";

        $.ajax({
            url: "/item/delete",
            type: "DELETE",
            contentType: "application/json",
            data: JSON.stringify(item),
            async: false,
            success: function (data) {
                console.log("success: ", data);
                deleteResponse = data;
            },
            error: function (xhr, status, error) {
                console.log(xhr);
                console.log(status);
                console.log(error);
                deleteResponse = status;
            }
        });


        if (deleteResponse === "ok") {
            window.alert("Delete successfull");
        } else {
            window.alert("Delete not successfull.Has following errors \n" +
                deleteResponse
            );
        }
    }
}

// define function for check errors
const checkItemErrors = () => {

    let errors = "";
    // check all required element
    if (items.category == null) {
        errors = errors + "select Ite category\n";
    }
    if (items.name == null) {
        errors = errors + "Enter a Valid Name\n";
    }

    return errors;
}


//define function for save suppliers
const buttonItemSubmit = () => {

    //need to check required element has valid value
    let errors = checkItemErrors();
    if (errors == "") {

        //get User confirmation
        let userConfirm = window.confirm("Are you sure to submit following Item Details..? \n" + "Item name : " + items.name );

        if (userConfirm) {
            let saveResponse = sendDataFromAjaxRequest("/item/insert","POST",items);
            if (saveResponse == "ok") {

                window.alert("Save is Sucessfull...!");

                //window.location.reload(); //for browser refresh(it's not a good option.full browser is refresh)

                //refresh form area
                refreshItemForm();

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

const checkItemUpdates = () => {
    let updates = "";


    if (items.category != olditem.category) {
        updates = updates + "category is changed\n";
    }

    if (items.name != olditem.name) {
        updates = updates + "name is changed\n";
    }

    if (items.reorderpoint != olditem.reorderpoint) {
        updates = updates + "re-order point is changed\n";
    }

    if (items.reorderquantity != olditem.reorderquantity) {
        updates = updates + "re-order quantity is changed\n";
    }


    return updates;
}

//define function for update item
const updateItem = () => {

    let formErrors = checkItemErrors();

    if (formErrors == "") {
        let updates = checkItemUpdates();
        if (updates == "") {
            window.alert("Form hasn't any changes..!");
        } else {
            let userConfirm = window.confirm("Form has following changes..\n" + updates + " \n Are you sure to apply above changes..?");

            if (userConfirm) {
                let updateResponse = sendDataFromAjaxRequest("/item/update","put",items);
                if (updateResponse === "ok") {
                    window.alert("Update Sucessfully...!");

                    //window.location.reload(); //for browser refresh(it's not a good option.full browser is refresh)

                    //refresh form area
                    refreshItemForm();

                    //call table refresh function data save(best option)
                    refreshTable();

                } else {
                    window.alert("Update Not Successfully.has following errors \n" + updateResponse);
                }

            }
        }
    } else {
        window.alert("Form has following errors \n" + formErrors);
    }
}


//define function for refresh employee form
const refreshItemForm = () => {

    modaladditem.reset(); //static ewa refresh wenwa


    //button show
    submit.style.display = "block";
    update.style.display = "none";

    //create new object
    items = new Object();


}
