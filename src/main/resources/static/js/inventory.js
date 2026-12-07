window.addEventListener("load", () => {
    refreshTable();
})


inventory = new Array();
let displayPropertyListsinventory = [
    { dataType: "function", property: (dataOb) => dataOb.item ? dataOb.item.category : "" },
    { dataType: "function", property: (dataOb) => dataOb.item ? dataOb.item.name : "" },
    { dataType: "string", property: "quantity" },
    { dataType: "function", property: (dataOb) => dataOb.expiryDate ?? "-" },
];


//meken table eka refresh karanawa
const refreshTable = () => {

    inventory = getAjaxGetRequest("/inventory/alldata");





    let tableBodyElementlistinventory = document.querySelector("#inventorytable");
    fillDataIntoTable(tableBodyElementlistinventory, inventory, displayPropertyListsinventory, refileInventory, deleteInventory, printInventory);



}



setupTableSearch(
    "#searchinventory",
    () => inventory,
    displayPropertyListsinventory,
    (list) => fillDataIntoTable(
        document.querySelector("#inventorytable"),
        list,
        displayPropertyListsinventory,
        refileInventory,
        deleteInventory,
        printInventory
    )
);


//define function for refileemployee employee records
const refileInventory = (dataOb) => {

}

//define function for print employee records
const printInventory = (dataOb) => {

}

//define function for deleete employee records
const deleteInventory = (dataOb) => {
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