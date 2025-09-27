const purchaseBtn = document.getElementById('purchase-btn');
const cashInput = document.getElementById('cash');
const changeDue = document.getElementById('change-due');
const priceValue = document.getElementById('price-value');

// Variables globales para la prueba
let price = 19.5;
let cid = [
    ["PENNY", 1.01],
    ["NICKEL", 2.05],
    ["DIME", 3.1],
    ["QUARTER", 4.25],
    ["ONE", 90],
    ["FIVE", 55],
    ["TEN", 20],
    ["TWENTY", 60],
    ["ONE HUNDRED", 100]
];

// Actualiza el precio mostrado en el HTML
priceValue.textContent = price;

const currencyValues = {
    "PENNY": 0.01,
    "NICKEL": 0.05,
    "DIME": 0.1,
    "QUARTER": 0.25,
    "ONE": 1,
    "FIVE": 5,
    "TEN": 10,
    "TWENTY": 20,
    "ONE HUNDRED": 100
};

// Función principal para manejar la lógica de la caja registradora
const checkChange = () => {
    const cash = parseFloat(cashInput.value);

    // Caso 1: Efectivo insuficiente
    if (cash < price) {
        alert("Customer does not have enough money to purchase the item");
        return;
    }

    // Caso 2: Pago exacto
    if (cash === price) {
        changeDue.textContent = "No change due - customer paid with exact cash";
        return;
    }

    let changeDueAmount = cash - price;
    let totalCid = cid.reduce((sum, [, amount]) => sum + amount, 0);

    // Redondeo para evitar problemas de coma flotante
    changeDueAmount = parseFloat(changeDueAmount.toFixed(2));
    totalCid = parseFloat(totalCid.toFixed(2));

    // Caso 3: Fondos insuficientes en el cajón
    if (totalCid < changeDueAmount) {
        changeDue.textContent = "Status: INSUFFICIENT_FUNDS";
        return;
    }

    // Caso 4: Cambio a devolver
    let change = [];
    const reversedCid = cid.slice().reverse();

    for (const [unit, amount] of reversedCid) {
        let value = currencyValues[unit];
        let availableAmount = amount;
        let billsToReturn = 0;

        while (changeDueAmount >= value && availableAmount > 0) {
            changeDueAmount -= value;
            availableAmount -= value;
            billsToReturn += value;

            // Redondeo en cada paso para mantener la precisión
            changeDueAmount = parseFloat(changeDueAmount.toFixed(2));
        }

        if (billsToReturn > 0) {
            change.push([unit, billsToReturn]);
        }
    }

    // Si no se puede dar el cambio exacto
    if (changeDueAmount > 0) {
        changeDue.textContent = "Status: INSUFFICIENT_FUNDS";
        return;
    }

    // Caso 5: Cajón cerrado (cambio exacto vacía el cajón)
    if (totalCid === cash - price) {
        let closedStatus = "Status: CLOSED";
        for (const [unit, amount] of change) {
            closedStatus += ` ${unit}: $${amount}`;
        }
        changeDue.textContent = closedStatus;
        return;
    }

    // Caso 6: Cajón abierto
    let openStatus = "Status: OPEN";
    for (const [unit, amount] of change) {
        openStatus += ` ${unit}: $${amount}`;
    }
    changeDue.textContent = openStatus;
};

// Evento del botón de compra
purchaseBtn.addEventListener('click', checkChange);

// Opcional: para permitir al usuario cambiar el precio
document.getElementById('price-value').addEventListener('click', () => {
    const newPrice = prompt("Ingrese un nuevo precio:");
    if (newPrice !== null && !isNaN(newPrice) && newPrice > 0) {
        price = parseFloat(newPrice);
        priceValue.textContent = price;
     }
});