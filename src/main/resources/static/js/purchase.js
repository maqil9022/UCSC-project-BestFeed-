

let purchaseorders = [];

let displayPropertyporder = [
    { dataType: "string", property: "po_number" },
    { dataType: "function", property: (dataOb) => dataOb.supplier_id.companyname },
    { dataType: "string", property: "status" },
    { dataType: "string", property: "created_at" },
    { dataType: "string", property: "expected_date" }
];

// table ekta data fill karanna 
const fillDataIntoPurchaseOrderTable = (tableBodyElement, dataList, displayProperty, refileFunction, deleteFunction, printFunction, buttonVisibility = true) => {
    tableBodyElement.innerHTML = "";

    dataList.forEach((dataOb, index) => {
        let tr = document.createElement("tr");

        let tdno = document.createElement("td");
        tdno.innerText = parseInt(index) + 1;
        tr.appendChild(tdno);
        displayProperty.forEach(displayProperty => {
            let td = document.createElement("td");

            if (displayProperty.property === "status") {
                let statusLabel = document.createElement("div");
                statusLabel.innerText = dataOb.status;
                td.appendChild(statusLabel);

                // only show the action buttons while the order is still pending
                if (dataOb.status === "pending") {
                    let acceptBtn = document.createElement("button");
                    acceptBtn.innerHTML = "<i class='bi bi-hand-thumbs-up'>Receive</i>";
                    acceptBtn.className = "btn btn-sm btn-outline-success m-1";
                    acceptBtn.onclick = () => {
                        currentGRNPurchaseOrder = dataOb;
                        supplier = JSON.parse(JSON.stringify(dataOb.supplier_id));
                        selectSupplierGRN.value = supplier.companyname;

                        // reset payment toggle back to "Paid" for each new GRN
                        // fixed: "paid"/"oncredit" don't match what the grns.payment_type
                        // column actually accepts (confirmed via MySQL Workbench - the one
                        // existing successful row stored 'cash') - using "cash"/"credit" instead.
                        paymentInput.value = "cash";
                        document.getElementById("paidBtn").classList.add("active");
                        document.getElementById("creditBtn").classList.remove("active");

                        // item rows: fetch this order's existing line items and rebuild the cards
                        // fixed: getElementById takes a raw id, not a CSS selector - the leading
                        // "#" meant this always returned null, so itemsContainer.querySelectorAll()
                        // below threw as soon as the first line item was processed.
                        let itemsContainer = document.getElementById("grnContainer");
                        itemsContainer.innerHTML = "";

                        let existingItems = getAjaxGetRequest("/purchase_order_items/byPurchase/" + dataOb.id);
                        (async () => {
                            for (const lineItem of existingItems) {
                                await window.addgrnRow();
                                let cards = itemsContainer.querySelectorAll(".item-card");
                                let lastCard = cards[cards.length - 1];
                                lastCard.querySelector(".product-select").value = JSON.stringify(lineItem.item_id);
                                lastCard.querySelector(".qty-input").value = lineItem.quantity;
                            }
                            // setting .value directly above doesn't fire "input", so the totals
                            // box wouldn't otherwise reflect the refilled quantities.
                            window.updateGRNTotals();
                        })();



                        $("#GRNform").modal("show");

                    };
                    td.appendChild(acceptBtn);


                    let cancelBtn = document.createElement("button");
                    cancelBtn.innerHTML = "<i class='bi bi-hand-thumbs-down'>Cancel</i>";
                    cancelBtn.className = "btn btn-sm btn-outline-danger m-1";
                    cancelBtn.onclick = () => {
                        cancelPurchaseOrder(dataOb);
                    };
                    td.appendChild(cancelBtn);
                }

            } else if (displayProperty.dataType === "string") {
                td.innerText = dataOb[displayProperty.property];

            } else if (displayProperty.dataType === "function") {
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
        }

        let buttonprint = document.createElement("button");
        buttonprint.innerHTML = '<i class="fa-solid fa-print"></i>';
        buttonprint.className = "btn btn-sm btn-outline-primary fw-bold";
        tdaction.appendChild(buttonprint);
        buttonprint.onclick = () => {
            console.log("print", dataOb);
            printFunction(dataOb);
        }

        tr.appendChild(tdaction);        // fixed: now actually attached
        tableBodyElement.appendChild(tr); // fixed: now the row actually gets added to the table
    });
}

const renderPurchaseTable = (dataList) => {
    let tableBodyElementPurchase = document.querySelector("#purchaseOrderTable");
    fillDataIntoPurchaseOrderTable(
        tableBodyElementPurchase,
        dataList,
        displayPropertyporder,
        refilePurchaseorder,
        deleteporder,
        printEmployee
    );
};


let receiveNote = [];

let displayPropertyReceiveNote = [
    { dataType: "string", property: "grn_number" },
    { dataType: "function", property: (dataOb) => dataOb.supplier_id.companyname },
    { dataType: "function", property: (dataOb) => dataOb.purchase_order_id.po_number },
    { dataType: "string", property: "payment_type" },
    { dataType: "string", property: "items_subtotal" },
    { dataType: "string", property: "extra_costs_total" },
    { dataType: "string", property: "grand_total" }
];



//meken table eka refresh karanawa
const refreshTable = () => {
    purchaseorders = getAjaxGetRequest("/purchase_orders/alldata");
    renderPurchaseTable(purchaseorders);

    // receive note table
    receiveNote = getAjaxGetRequest("/grns/alldata");

    let tableBodyElementReceiveNote = document.querySelector("#receiveNoteTable");
    fillDataIntoTable(tableBodyElementReceiveNote, receiveNote, displayPropertyReceiveNote, refileReceive, deleteReceive, printEmployee);



}



window.addEventListener("load", () => {
    refreshTable();

    //search bar eka filter karanda
    const searchInput = document.querySelector("#purchaseSearch");
    searchInput.addEventListener("input", () => {
        const query = searchInput.value.trim().toLowerCase();

        if (!query) {
            renderPurchaseTable(purchaseorders);
            return;
        }

        const filtered = purchaseorders.filter((dataOb) => {
            const po_number = String(dataOb.po_number ?? "").toLowerCase();
            const companyname = (dataOb.supplier_id?.companyname ?? "").toLowerCase();
            const status = String(dataOb.status ?? "").toLowerCase();
            const created_at = String(dataOb.created_at ?? "").toLowerCase();
            const expected_date = String(dataOb.expected_date ?? "").toLowerCase();

            return (
                po_number.includes(query) ||
                companyname.includes(query) ||
                status.includes(query) ||
                created_at.includes(query) ||
                expected_date.includes(query)
            );
        });

        renderPurchaseTable(filtered);
    });

})


//define function for refileemployee employee records
const refilePurchaseorder = (dataOb) => {

    purchaseorder = JSON.parse(JSON.stringify(dataOb));
    oldpurchaseorder = JSON.parse(JSON.stringify(dataOb));

    $("#modalOrderForm").modal("show");


    // supplier: the dropdown's option values are JSON strings of the whole supplier
    // object (see fillDataIntoSelect in main.js), so a plain id would never match any
    // option. Find the option whose id matches this order's supplier and select that one.
    let supplierSelectEl = document.getElementById("selectSupplier");
    for (let opt of supplierSelectEl.options) {
        if (!opt.value) continue;
        let optSupplier = JSON.parse(opt.value);
        if (optSupplier.id === dataOb.supplier_id.id) {
            supplierSelectEl.value = opt.value;
            break;
        }
    }

    // item rows: fetch this order's existing line items and rebuild the cards
    let itemsContainer = document.getElementById("itemsContainer");
    itemsContainer.innerHTML = "";

    let existingItems = getAjaxGetRequest("/purchase_order_items/byPurchase/" + dataOb.id);
    (async () => {
        for (const lineItem of existingItems) {
            await window.addItemRow();
            let cards = itemsContainer.querySelectorAll(".item-card");
            let lastCard = cards[cards.length - 1];
            lastCard.querySelector(".product-select").value = JSON.stringify(lineItem.item_id);
            lastCard.querySelector(".qty-input").value = lineItem.quantity;
        }
    })();

    //required date
    Requireddate.value = purchaseorder.expected_date;

    //button show
    document.getElementById("poSubmit").style.display = "none";
    document.getElementById("poUpdate").style.display = "block";

}








//define function for refileemployee employee records
const refileReceive = (dataOb) => { }


//define function for print employee records
const printEmployee = (dataOb) => {

}

//define function for deleete employee records
const deleteporder = (dataOb) => {
    purchase_order = dataOb;
    let userConfirm = window.confirm("are you sure to delete ");

    if (userConfirm) {
        let deleteResponse = "ok";


        $.ajax({
            url: "/purchase_orders/delete",
            type: "DELETE",
            contentType: "application/json",
            data: JSON.stringify(purchase_order),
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
            refreshTable();
        } else {
            window.alert("Delete not successfull.Has following errors \n" +
                deleteResponse
            );
        }
    }

}



//define function for deleete employee records
const deleteReceive = (dataOb) => { }


//button to cancelOrder
const cancelPurchaseOrder = (dataOb) => {
    let userConfirm = window.confirm("Are you sure you want to cancel this order?");
    if (!userConfirm) return;

    dataOb.status = "cancelled";

    $.ajax({
        url: "/purchase_orders/updateStatus",
        type: "PUT",
        contentType: "application/json",
        data: JSON.stringify(dataOb),
        success: function (data) {
            if (data === "ok") {
                window.alert("Order cancelled");
                refreshTable();
            } else {
                window.alert("Cancel not successful.\n" + data);
            }
        },
        error: function (xhr, status, error) {
            console.log(xhr, status, error);
            window.alert("Cancel failed: " + status);
        }
    });
};

// fetch items from the server and build <option> html for the product dropdown
async function loadItemOptionsHTML() {
    let dbItems = await getAjaxGetRequest("/item/alldata");
    let optionsHtml = `<option selected disabled value="">Select Product</option>`;
    dbItems.forEach(itemOb => {
        optionsHtml += `<option value='${JSON.stringify(itemOb)}'>${itemOb.name}</option>`;
    });
    return optionsHtml;
}

document.addEventListener("DOMContentLoaded", () => {
    const itemsContainer = document.getElementById("itemsContainer");
    const addItemBtn = document.getElementById("addItemBtn");
    const addGRNBtn = document.getElementById("addgrnBtn");
    // fixed: grnContainer/extraCostContainer were never declared, so every call to
    // addgrnRow()/addcostcolumn() threw "grnContainer is not defined" (a silent
    // unhandled promise rejection, since both are async functions) and never
    // appended anything - including the very first call on page load.
    const grnContainer = document.getElementById("grnContainer");
    const extraCostContainer = document.getElementById("extraCostContainer");

    // Add initial item on load
    addItemRow();
    addItemBtn.addEventListener("click", addItemRow);
    window.addItemRow = addItemRow;

    //add grn item on load
    addgrnRow();
    addGRNBtn.addEventListener("click", addgrnRow);
    // fixed: refreshTable()'s "Receive" button calls window.addgrnRow(), but this was
    // never exported (unlike window.addItemRow above), so it threw
    // "window.addgrnRow is not a function" and the GRN form never got refilled.
    window.addgrnRow = addgrnRow;

    //add cost on load
    addcostcolumn();
    addExtraCost.addEventListener("click", addcostcolumn);

    // payment toggle buttons: swap the "active" class (styled in purchase.css) and
    // keep the hidden #paymentInput in sync, instead of the old inline onclick that
    // only ever set the value with no visual feedback.
    // fixed: sending "cash"/"credit" now - see note above where the value is reset.
    const paidBtn = document.getElementById("paidBtn");
    const creditBtn = document.getElementById("creditBtn");
    paidBtn.addEventListener("click", () => {
        paymentInput.value = "cash";
        paidBtn.classList.add("active");
        creditBtn.classList.remove("active");
    });
    creditBtn.addEventListener("click", () => {
        paymentInput.value = "credit";
        creditBtn.classList.add("active");
        paidBtn.classList.remove("active");
    });

    // live Items subtotal / Total, recalculated whenever a qty/cost field in either
    // container changes - matches the totals box in the reference design.
    const updateGRNTotals = () => {
        let itemsSubtotal = 0;
        grnContainer.querySelectorAll(".item-card").forEach(card => {
            let qty = parseFloat(card.querySelector(".qty-input").value) || 0;
            let cost = parseFloat(card.querySelector(".cost-input").value) || 0;
            itemsSubtotal += qty * cost;
        });

        let extraCostsTotal = 0;
        extraCostContainer.querySelectorAll(".cost-card").forEach(card => {
            let cost = parseFloat(card.querySelector(".cost-input").value) || 0;
            extraCostsTotal += cost;
        });

        document.getElementById("grnItemsSubtotalDisplay").innerText = itemsSubtotal.toFixed(2);
        document.getElementById("grnGrandTotalDisplay").innerText = (itemsSubtotal + extraCostsTotal).toFixed(2);
    };
    grnContainer.addEventListener("input", updateGRNTotals);
    extraCostContainer.addEventListener("input", updateGRNTotals);
    // exposed so the "Receive" flow (refreshTable, in this same file) can refresh the
    // totals after it fills in existing line items programmatically - setting
    // .value directly doesn't fire an "input" event, so the listeners above won't
    // pick it up on their own.
    window.updateGRNTotals = updateGRNTotals;


    // Template to add line item card
    // NOTE: no id="selectItem" / id="quantity" here anymore - every card used to share
    // the same id, so only the FIRST card could ever be read. We use classes instead
    // (.product-select / .qty-input) and read each card's own values when submitting.
    async function addItemRow() {
        const itemCard = document.createElement("div");
        itemCard.className = "item-card p-3 mb-3 position-relative";

        let optionsHtml = await loadItemOptionsHTML();

        itemCard.innerHTML = `
      <div class="d-flex justify-content-between align-items-center mb-2">
        <select class="form-select w-75 product-select" required>
          ${optionsHtml}
        </select>
        <button type="button" class="btn btn-sm btn-outline-danger border-0 remove-item-btn">
          <i class="bi bi-trash3"></i>
        </button>
      </div>

      <div class="row g-2 mb-2">
        <div class="col-6">
          <label class="form-label extra-small text-muted mb-1">quantity</label>
          <input type="number" class="form-control form-select-sm qty-input" placeholder="e.g. 10" min="1">
        </div>
      </div>
      `;

        itemsContainer.appendChild(itemCard);

        itemCard.querySelector(".remove-item-btn").addEventListener("click", () => {
            itemCard.remove();

        });
    }




    // Template to add GRN item card
    async function addgrnRow() {
        const itemCard = document.createElement("div");
        itemCard.className = "item-card p-3 mb-3 position-relative";

        let optionsHtml = await loadItemOptionsHTML();


        itemCard.innerHTML = `
      <div class="d-flex justify-content-between align-items-center mb-2">
        <select class="form-select w-75 product-select" required  >
          ${optionsHtml}
        </select>
        <button type="button" class="btn btn-sm btn-outline-danger border-0 remove-item-btn">
          <i class="bi bi-trash3">remove</i>
        </button>
      </div>

      <div class="row g-2 mb-2">
        <div class="col-6">
          <label class="form-label extra-small text-muted mb-1">quanity</label>
          <input type="number" class="form-control form-select-sm qty-input" placeholder="e.g. 10" min="0" onchange="purchaseorder.selectedquantity = this.value;">
        </div>
        <div class="col-6">
          <label class="form-label extra-small text-muted mb-1">Cost per Unit (Rs.)</label>
          <input type="number" step="0.01" class="form-control form-select-sm cost-input" placeholder="0.00" min="0">
        </div>
      </div>

      <div class="row g-2 mb-2">
        <div class="col-6">
          <label class="form-label extra-small text-muted mb-1">Free Items (optional)</label>
          <input type="number" class="form-control form-select-sm free-items" placeholder="e.g. 5" min="0">
        </div>
        
        <div class="col-6">
          <label class="form-label extra-small text-muted mb-1">Selling Price(optional)</label>
          <input type="number" class="form-control form-select-sm selling-price" placeholder="e.g. 5" min="0">
        </div>
        <div>
            <label class="form-label extra-small text-muted mb-1">Expiry Date (optional)</label>
            <input type="date" class="form-control form-select-sm exp-date">
        </div>
      </div>

      
      `;

        grnContainer.appendChild(itemCard);

        itemCard.querySelector(".remove-item-btn").addEventListener("click", () => {
            itemCard.remove();

        });
    }


    async function addcostcolumn() {
        const itemCard = document.createElement("div");
        itemCard.className = "cost-card p-3 mb-3 position-relative";


        itemCard.innerHTML = `

            
        <div class="row g-2 mb-2">
        <div class="col-6">
          <input type="text" class="form-control form-select-sm reason" placeholder="e.g.Delivery"  >
        </div>
        <div class="col-6">
          <input type="number" step="0.01" class="form-control form-select-sm cost-input" placeholder="0.00" min="0">
        </div>
        
        <button type="button" class="btn btn-sm btn-outline-danger border-0 remove-item-btn">
          <i class="bi bi-trash3"></i>
        </button>
      </div>
        `;

        // fixed: this was appending extra-cost rows into grnContainer, mixing them
        // in with the item cards instead of the dedicated #extraCostContainer div.
        extraCostContainer.appendChild(itemCard);

        itemCard.querySelector(".remove-item-btn").addEventListener("click", () => {
            itemCard.remove();

        });

    }



});



async function loadSupplierDropdown() {
    // 1. get data 
    let dbSupplier = await getAjaxGetRequest("/supplier/companyname");

    // 2. Fill the select dropdown
    const selectSupplier = document.getElementById("selectSupplier");
    fillDataIntoSelect(selectSupplier, "select Supplier", dbSupplier, 'companyname');
}

loadSupplierDropdown();

//function for check errors
const checkPoErrors = () => {

    // let errors = "";
    // check all required element
    // if (purchaseorder.suppliername == null) {
    //     errors = errors + "select a valid supplier \n";
    // }
    // if (purchaseorder.items == null) {
    //     errors = errors + "select items\n";
    // }
    // if (purchaseorder.quantity == null) {
    //     errors = errors + "Enter quantity\n";
    // }
    // if (purchaseorder.expected_date == null) {
    //     errors = errors + "select expected date\n";
    // }
}

//function for submit purchase order
const btnPosubmit = () => {
    let selectSupplier = document.getElementById("selectSupplier");
    if (!selectSupplier.value) { window.alert("Please select a supplier"); return; }

    let selectedSupplier = JSON.parse(selectSupplier.value);

    let newOrder = new Object();
    newOrder.supplier_id = selectedSupplier;
    newOrder.status = "pending";
    newOrder.expected_date = Requireddate.value;

    let response = sendDataFromAjaxRequest("/purchase_orders/insert", "POST", newOrder);
    let newOrderId = parseInt(response);

    if (isNaN(newOrderId)) {
        window.alert("Order not saved.\n" + response);
        return;
    }

    // save each item row against the new order id
    let itemsContainer = document.getElementById("itemsContainer");
    let itemCards = itemsContainer.querySelectorAll(".item-card");
    let allItemsOk = true;

    itemCards.forEach(card => {
        let productSelect = card.querySelector(".product-select");
        let qtyInput = card.querySelector(".qty-input");

        if (!productSelect.value || !qtyInput.value) { allItemsOk = false; return; }

        let lineItem = new Object();
        lineItem.purchase_id = { id: newOrderId };
        lineItem.item_id = JSON.parse(productSelect.value);
        lineItem.quantity = qtyInput.value;

        sendDataFromAjaxRequest("/purchase_order_items/insert", "POST", lineItem);
    });

    if (!allItemsOk) window.alert("Order saved, but some items were skipped (missing product or quantity)");

    window.alert("Purchase order created");
    $("#modalOrderForm").modal("hide");
    refreshpurchaseorderForm();
    refreshTable();
}


//function for submit GRN
const btnGRNubmit = () => {
    // fixed: this read the disabled #selectSupplierGRN text input (just the company
    // name string, not an id) and then used that same value for BOTH supplier_id and
    // purchase_order_id. The real ids are already sitting in `supplier` and
    // `currentGRNPurchaseOrder`, set when "Receive" was clicked in refreshTable().
    if (!currentGRNPurchaseOrder || !supplier) {
        window.alert("No purchase order selected for this GRN.");
        return;
    }

    let itemsContainer = document.getElementById("grnContainer");
    let itemCards = itemsContainer.querySelectorAll(".item-card");
    let costContainer = document.getElementById("extraCostContainer");
    let costCards = costContainer.querySelectorAll(".cost-card");

    // totals shown in the "Items subtotal / Total" box - computed the same way as
    let itemsSubtotal = 0;
    itemCards.forEach(card => {
        let qty = parseFloat(card.querySelector(".qty-input").value) || 0;
        let cost = parseFloat(card.querySelector(".cost-input").value) || 0;
        itemsSubtotal += qty * cost;
    });
    let extraCostsTotal = 0;
    costCards.forEach(card => {
        extraCostsTotal += parseFloat(card.querySelector(".cost-input").value) || 0;
    });

    let newGrn = new Object();
    newGrn.supplier_id = { id: supplier.id };
    newGrn.purchase_order_id = { id: currentGRNPurchaseOrder.id };
    newGrn.payment_type = paymentInput.value;
    newGrn.note = inputNote.value;
    newGrn.items_subtotal = itemsSubtotal;
    newGrn.extra_costs_total = extraCostsTotal;
    newGrn.grand_total = itemsSubtotal + extraCostsTotal;

    let response = sendDataFromAjaxRequest("/grns/insert", "POST", newGrn);
    let newGRNId = parseInt(response);

    if (isNaN(newGRNId)) {
        window.alert("GRN not saved.\n" + response);
        return;
    }

    // save each item row against the new grn
    let allItemsOk = true;

    itemCards.forEach(card => {
        let productSelect = card.querySelector(".product-select");
        let qtyInput = card.querySelector(".qty-input");
        // fixed: these were missing the leading "." so querySelector looked for
        // literal <cost-input>/<free-items>/<selling-price>/<exp-date> tags, which
        // don't exist - each call returned null and ".value" below threw.
        let costInput = card.querySelector(".cost-input");
        let freeBagsInput = card.querySelector(".free-items");
        let sellingPriceInput = card.querySelector(".selling-price");
        let expDateInput = card.querySelector(".exp-date");

        // fixed: free bags, selling price and expiry date are labelled "(optional)"
        // in the form, but were all required here - a normal row with just a
        // product/qty/cost would get silently dropped.
        if (!productSelect.value || !qtyInput.value || !costInput.value) { allItemsOk = false; return; }

        let grnItem = new Object();
        grnItem.grn_id = { id: newGRNId };
        grnItem.product_id = JSON.parse(productSelect.value);
        grnItem.quantity = qtyInput.value;
        grnItem.free_quantity = freeBagsInput.value || 0;
        grnItem.cost_per_unit = costInput.value;
        grnItem.selling_price = sellingPriceInput.value || 0;
        grnItem.expiry_date = expDateInput.value || null;

        let itemResponse = sendDataFromAjaxRequest("/grn_items/insert", "POST", grnItem);
        if (itemResponse !== "ok") {
            allItemsOk = false;
        }


    });

    // save each cost row against the new grn
    let allCostsOk = true;

    costCards.forEach(card => {
        // fixed: same missing "." bug as above.
        let reasonInput = card.querySelector(".reason");
        let costInput = card.querySelector(".cost-input");

        if (!reasonInput.value || !costInput.value) { allCostsOk = false; return; }

        let extraCost = new Object();
        // fixed: was `newOrderId`, a global that only btnPosubmit() ever sets (for a
        // purchase order, not a GRN) - this either sent a stale id from the last PO
        // submission or NaN/undefined. The id this GRN's extra costs belong to is
        // newGRNId, returned by the /grns/insert call above.
        extraCost.grn_id = { id: newGRNId };
        extraCost.cost_name = reasonInput.value;
        extraCost.amount = costInput.value;

        sendDataFromAjaxRequest("/grn_extra_costs/insert", "POST", extraCost);
    });

    if (!allItemsOk) window.alert("GRN saved, but some items were skipped (missing product, quantity or cost)");
    // fixed: allCostsOk was computed but never checked, so a skipped extra-cost row
    // failed silently.
    if (!allCostsOk) window.alert("GRN saved, but some extra costs were skipped (missing reason or amount)");

    // fixed: this was showing the purchase-order success message, hiding the
    // purchase-order modal (#modalOrderForm instead of #GRNform), and resetting the
    // purchase-order form (refreshpurchaseorderForm() clears #itemsContainer /
    // #selectSupplier / the po Submit-Update buttons - none of which belong to the
    // GRN modal). All copy-pasted from btnPosubmit().
    window.alert("Goods Receive Note created");



    //update purchase order status field
    // mark the purchase order as received so the Receive/Cancel buttons disappear
    let statusResponse = sendDataFromAjaxRequest(
        "/purchase_orders/updateStatus",
        "PUT",
        { id: currentGRNPurchaseOrder.id, status: "completed" }
    );
    if (statusResponse !== "ok") {
        window.alert("GRN saved, but the purchase order status was not updated.\n" + statusResponse);
    }



    $("#GRNform").modal("hide");
    refreshTable();

}


//function forcheck updates
const checkpurchaseorderUpdates = () => {

}

//function for update
const updatepurchaseOrder = () => {

}

//function for refresh purchase_order form
const refreshpurchaseorderForm = () => {

    // NOTE: modalOrderForm is a <div class="modal">, not a <form>, so .reset() isn't
    // a real method on it - clear the fields we actually used instead.
    document.getElementById("selectSupplier").value = "";
    Requireddate.value = "";

    // clear out all item rows and start fresh with one empty row
    let itemsContainer = document.getElementById("itemsContainer");
    itemsContainer.innerHTML = "";
    document.getElementById("addItemBtn").click();

    //button show
    document.getElementById("poSubmit").style.display = "block";
    document.getElementById("poUpdate").style.display = "none";

    //create new object
    purchaseorder = new Object();

}

setupTableSearch(
    "#grnSearch",
    () => receiveNote,
    displayPropertyReceiveNote,
    (list) => fillDataIntoTable(
        document.querySelector("#receiveNoteTable"),
        list,
        displayPropertyReceiveNote,
        refileReceive,
        deleteReceive,
        printEmployee
    )
);