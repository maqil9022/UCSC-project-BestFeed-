window.addEventListener("load", () => {
    refreshTable();
})


//meken table eka refresh karanawa
const refreshTable = () => {

    inventory = new Array();
    inventory = getAjaxGetRequest("/inventory/alldata");


    let displayPropertyListsinventory = [
    { dataType: "function", property: (dataOb) => dataOb.item ? dataOb.item.category : "" },
    { dataType: "function", property: (dataOb) => dataOb.item ? dataOb.item.name : "" },
    { dataType: "string", property: "quantity" },
    { dataType: "function", property: (dataOb) => dataOb.expiryDate ?? "-" },
];


    let tableBodyElementlistinventory = document.querySelector("#inventorytable");
    fillDataIntoTable(tableBodyElementlistinventory, inventory, displayPropertyListsinventory, refileEmployee, deleteEmployee, printEmployee);



}

//define function for refileemployee employee records
const refileEmployee = (dataOb) => {

}

//define function for print employee records
const printEmployee = (dataOb) => {

}

//define function for deleete employee records
const deleteEmployee = (dataOb) => {
    employe = dataOb;
    let userConfirm = window.confirm("are you sure to delete ");

    if (userConfirm) {
        let deleteResponse = "ok";
        if (deleteResponse === "ok") {
            window.alert("Delete successfull");
        } else {
            window.alert("Delete not successfull.Has following errors \n" +
                deleteResponse
            );
        }
    }
}