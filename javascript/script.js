

function makeTable(event) {

    event.preventDefault();

    const oldTable = document.getElementById("multTable");
    if (oldTable) {
        oldTable.remove();
    }

    const mcv = parseInt(document.getElementById("mcv").value);
    const xcv = parseInt(document.getElementById("xcv").value);
    const mrv = parseInt(document.getElementById("mrv").value);
    const xrv = parseInt(document.getElementById("xrv").value);

    numrows = xrv - mrv + 2;
    numcols = xcv - mcv + 2;

    const multtable = document.createElement("table");
    multtable.id = "multTable";
    const multtablebody = document.createElement("tbody")
    for (let i = 0; i < numcols; i++) {
        const row = document.createElement("tr");
        for (let j = 0; j < numrows; j++) {
            const cell = document.createElement("td");
            const prod = (mrv + j - 1) * (mcv + i - 1);

            if (i === 0 && j === 0) {
                cell.textContent = "";
            } else if (j === 0) {
                cell.textContent = mcv + i - 1;
            } else if (i === 0) {
                cell.textContent = mrv + j - 1;
            } else {
                cell.textContent = prod;
            }
            row.appendChild(cell);

        }

        multtablebody.appendChild(row);
    }

    multtable.appendChild(multtablebody);
    document.body.appendChild(multtable);
}

function validateInput(input) {
    const value = parseInt(input.value);

    let nextElement = input.nextElementSibling;
    if (nextElement && nextElement.className === "input-error") {
        nextElement.remove();
    }

    const mcv = parseInt(document.getElementById("mcv").value);
    const xcv = parseInt(document.getElementById("xcv").value);
    const mrv = parseInt(document.getElementById("mrv").value);
    const xrv = parseInt(document.getElementById("xrv").value);

    if (isNaN(value) || value < -50 || value > 50) {

        input.style.border = "2px solid red";

        const errorMessage = document.createElement("span");
        errorMessage.className = "input-error";
        errorMessage.style.color = "red";
        errorMessage.style.marginLeft = "10px";
        errorMessage.textContent = "Enter -50 to 50";

        input.after(errorMessage);
    } else {
        const mcv = parseInt(document.getElementById("mcv").value);
        const xcv = parseInt(document.getElementById("xcv").value);
        const mrv = parseInt(document.getElementById("mrv").value);
        const xrv = parseInt(document.getElementById("xrv").value);

        if (mcv >= xcv && (input.id === "mcv" || input.id === "xcv")) {
            input.style.border = "2px solid red";

            const errorMessage = document.createElement("span");
            errorMessage.className = "input-error";
            errorMessage.style.color = "red";
            errorMessage.style.marginLeft = "10px";
            errorMessage.textContent = "Minimum Value cannot exceed Maximum Value";

            input.after(errorMessage);
            
        } else if (mrv >= xrv && (input.id === "mrv" || input.id === "xrv")) {
            input.style.border = "2px solid red";

            const errorMessage = document.createElement("span");
            errorMessage.className = "input-error";
            errorMessage.style.color = "red";
            errorMessage.style.marginLeft = "10px";
            errorMessage.textContent = "Minimum Value cannot exceed than Maximum Value";

            input.after(errorMessage);
        } else {
            input.style.border = "2px solid black";
        }

    }
    checkAllValid();
}

function checkAllValid() {
    const mcv = parseInt(document.getElementById("mcv").value);
    const xcv = parseInt(document.getElementById("xcv").value);
    const mrv = parseInt(document.getElementById("mrv").value);
    const xrv = parseInt(document.getElementById("xrv").value);

    const inputs = [mcv, xcv, mrv, xrv];

    const genButton = document.getElementById('genButton');

    let allValid = true;

    for (let i = 0; i < 4; i++) {
        if(isNaN(inputs[i]) || inputs[i] < -50 || inputs[i] > 50 || mcv >= xcv || mrv >= xrv) {
            allValid = false;
        }
    }

    if(allValid) {
        genButton.removeAttribute('disabled');
    } else {
        genButton.setAttribute('disabled', 'true');
    }
}

document.getElementById("mcv").addEventListener("input", function() {
    validateInput(this);
});

document.getElementById("xcv").addEventListener("input", function() {
    validateInput(this);
});

document.getElementById("mrv").addEventListener("input", function() {
    validateInput(this);
});

document.getElementById("xrv").addEventListener("input", function() {
    validateInput(this);
});

const genButton = document.getElementById("genButton");
genButton.addEventListener("click", makeTable);