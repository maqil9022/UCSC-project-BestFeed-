window.addEventListener("load", () => {
    refreshTable();
})


//meken table eka refresh karanawa
const refreshTable = () => {

    list = new Array();
    list = [
        { id: 1, invoiceNumber: "0001", customerName: "Mahith", itemName: "Layer Feed", qty: 10 , price: 300, lineTotal: 3000 },
        { id: 2, invoiceNumber: "0002", customerName: "Amantha", itemName: "Grower Feed", qty: 5 , price: 160 , lineTotal: 800},
        { id: 3, invoiceNumber: "0003", customerName: "Dulina", itemName: "CHick Feed", qty: 4 , price: 230, lineTotal: 920 },
    ];


    let displayPropertyLists = [
        { dataType: "string", property: "invoiceNumber" },
        { dataType: "string", property: "customerName" },
        { dataType: "string", property: "itemName" },
        { dataType: "string", property:"qty"},
        { dataType: "string", property:"price"},
        { dataType: "string", property:"lineTotal"}
    ];


    let tableBodyElementlist = document.querySelector("#tableList");
    fillDataIntoTable(tableBodyElementlist, list, displayPropertyLists, refileEmployee, deleteEmployee, printEmployee);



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