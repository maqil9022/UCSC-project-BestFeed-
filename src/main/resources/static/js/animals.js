window.addEventListener("load", () => {
    refreshTable();
})


//meken table eka refresh karanawa
const refreshTable = () => {

    animal = new Array();
    animal = [
        { id: 1, Acode: "0001", animalCategory: "Poultry", animalName: "Broiler", animalFoods: { id: 1, name: "Booster" }, animalEquipments: "Feeder 1KG", animalMedicines: "ChickTonic" },
        { id: 2, Acode: "0002", animalCategory: "LiveStock", animalName: "Goat", animalFoods: { id: 2, name: "Catlle Feed" }, animalEquipments: "Belt", animalMedicines: "Leverm" },
        { id: 3, Acode: "0003", animalCategory: "Exotic", animalName: "Horse", animalFoods: { id: 3, name: "Horse Feed" }, animalEquipments: "-", animalMedicines: "SuperX" },
    ];


    let displayPropertyLists = [
        { dataType: "string", property: "Acode" },
        { dataType: "string", property: "animalCategory" },
        { dataType: "string", property: "animalName" },
        // {dataType:"string",property:"bankAccNumber"},
        // {dataType:"string",property:"bankAccName"},
        // {dataType:"string",property:"bankBranch"},
        // {dataType:"string",property:"businessRegistrtion"},
    ];


    let tableBodyElementlist = document.querySelector("#tableList");
    fillDataIntoTable(tableBodyElementlist, animal, displayPropertyLists, refileEmployee, deleteEmployee, printEmployee);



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

// Creating add select options to select food

let animalFoods = [{ id: 1, name: "Layers Feed" }, { id: 1, name: "Growers Feed" }, { id: 1, name: "Chick Feed" }]

document.getElementById("createFoodSelectBtn").addEventListener("click", () => {
    // Create select element
    const selectElem = document.createElement("select");
    selectElem.id = "myDynamicSelect";
    selectElem.className = "form-select";
    selectElem.style.margin = "2px";

    // Create the remove button
    const removeBtn = document.createElement("button");
    removeBtn.innerHTML = '<i class="fa-solid fa-trash"></i>'; // using FontAwesome icon
    removeBtn.className = "btn btn-danger btn-sm";
    removeBtn.style.margin = "5px";

    // When clicked → remove this wrapper (select + button)
    removeBtn.addEventListener("click", () => {
        selectElem.remove();
        removeBtn.remove();
    });

    // Populate options
    animalFoods.forEach(name => {
        let optionElem = document.createElement("option");
        optionElem.value = name.id;
        optionElem.textContent = name.name;
        selectElem.appendChild(optionElem);
    });
    // Add the select into the container
    const container = document.getElementById("foodContainer");
    const buttoncontainer = document.getElementById("buttonContainer1");
    //   container.innerHTML = ""; // optional: clear previous
    container.appendChild(selectElem);
    buttoncontainer.appendChild(removeBtn);
});

fillDataIntoSelect(foodSelectElement, "Please select Food...", animalFoods, 'name');



// Creating add select options to select Equipments

let animalEquipments = [{ id: 1, name: "Feeder 1KG" }, { id: 1, name: "Drinker 9l" }, { id: 1, name: "Drinker 1l" }]

document.getElementById("createEquipmentSelectBtn").addEventListener("click", () => {
    // Create select element
    const selectElem = document.createElement("select");
    selectElem.id = "myDynamicSelect";
    selectElem.className = "form-select";
    selectElem.style.margin = "2px";

    // Create the remove button
    const removeBtn = document.createElement("button");
    removeBtn.innerHTML = '<i class="fa-solid fa-trash"></i>'; // using FontAwesome icon
    removeBtn.className = "btn btn-danger btn-sm";
    removeBtn.style.margin = "5px";

    // When clicked → remove this wrapper (select + button)
    removeBtn.addEventListener("click", () => {
        selectElem.remove();
        removeBtn.remove();
    });


    // Populate options
    animalEquipments.forEach(name => {
        let optionElem = document.createElement("option");
        optionElem.value = name.id;
        optionElem.textContent = name.name;
        selectElem.appendChild(optionElem);
    });
    // Add the select into the container
    const container = document.getElementById("equipmentContainer");
    const buttoncontainer = document.getElementById("buttonContainer2");
    //   container.innerHTML = ""; // optional: clear previous
    container.appendChild(selectElem);

    buttoncontainer.appendChild(removeBtn);
});

fillDataIntoSelect(equipmentSelectElement, "Please select Food...", animalEquipments, 'name');



// Creating add select options to select Medicines

let animalMedicines = [{ id: 1, name: "Coxid" }, { id: 1, name: "Gpro-min" }, { id: 1, name: "Helmasol" }]

document.getElementById("createMediSelectBtn").addEventListener("click", () => {
    // Create select element
    const selectElem = document.createElement("select");
    selectElem.id = "myDynamicSelect";
    selectElem.className = "form-select";
    selectElem.style.margin = "2px";

    // Create the remove button
    const removeBtn = document.createElement("button");
    removeBtn.innerHTML = '<i class="fa-solid fa-trash"></i>'; // using FontAwesome icon
    removeBtn.className = "btn btn-danger btn-sm";
    removeBtn.style.margin = "5px";

    // When clicked → remove this wrapper (select + button)
    removeBtn.addEventListener("click", () => {
        selectElem.remove();
        removeBtn.remove();
    });

    // Populate options
    animalMedicines.forEach(name => {
        let optionElem = document.createElement("option");
        optionElem.value = name.id;
        optionElem.textContent = name.name;
        selectElem.appendChild(optionElem);
    });
    // Add the select into the container
    const container = document.getElementById("medicineContainer");
    const buttoncontainer = document.getElementById("buttonContainer3");
    //   container.innerHTML = ""; // optional: clear previous
    container.appendChild(selectElem);
    buttoncontainer.appendChild(removeBtn);
});

fillDataIntoSelect(MedicineSelectElement, "Please select Food...", animalMedicines, 'name');