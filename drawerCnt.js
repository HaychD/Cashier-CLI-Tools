"use strict";

var prompt = require('prompt-sync')({sigint: true});
const dropArr = [
    300,
    325,
    350,
    375
];

function toFixedNumber(num, fixed) {
    var re = new RegExp('^-?\\d+(?:\.\\d{0,' + (fixed || -1) + '})?');
    return !num.toString().match(re) ? num.toString() : num.toString().match(re)[0];
}

// Just gonna go through my drawer count routine
// Asking how much of each coin/bill and app will math to calculate
while(true) {
    try {
        var total = 0.00;
        var pennies = prompt('Pennies => ', '0');
        pennies = Number(pennies);
        var nickels = prompt('Nickels => ', '0');
        nickels = Number(nickels);
        var dimes = prompt('Dimes => ', '0');
        dimes = Number(dimes);
        var quarters = prompt('Quarters => ', '0');
        quarters = Number(quarters);
        var addit = prompt('Additional Coins Total $ => ', '0');
        addit = Number(addit);

        // Calculate total change before moving onto bills.
        total = (pennies * .01) + (nickels * .05) + (dimes * .10) + (quarters * .25) + addit;
        console.log(`\n===========\nTotal Change: $${toFixedNumber(total, 2)}\n===========\n`);

        var oneDollarBills = prompt('1 Dollar Bills => ', '0');
        oneDollarBills = Number(oneDollarBills);
        var fiveDollarBills = prompt('5 Dollar Bills => ', '0');
        fiveDollarBills = Number(fiveDollarBills);
        var tenDollarBills = prompt('10 Dollar Bills => ', '0');
        tenDollarBills = Number(tenDollarBills);
        var twentyDollarBills = prompt('20 Dollar Bills => ', '0');
        twentyDollarBills = Number(twentyDollarBills);
        var fiftyDollarBills = prompt('50 Dollar Bills => ', '0');
        fiftyDollarBills = Number(fiftyDollarBills);
        var hundredDollarBills = prompt('100 Dollar Bills => ', '0');
        hundredDollarBills = Number(hundredDollarBills);

        // Calculate the rest of total to get full drawer amount.
        // Cashier will then calculate drop, but app will give end drawer drop
        // in case its their shift close.
        total += oneDollarBills + (fiveDollarBills * 5) + (tenDollarBills * 10) + (twentyDollarBills * 20)
        + (fiftyDollarBills * 50) + (hundredDollarBills * 100);
        
        // Attempted to make an estimation for normal drops but its not great.
        var estimateDrop = total > 475 ? (total >= 525 ? dropArr[Math.floor(Math.random()*dropArr.length)] : dropArr[0]) : 0;
        var shiftDrop = total - 150 > 0 ? toFixedNumber(total - 150, 0) : 0;

        console.log(`\n===========\nTotal Drawer: $${total}\nNormal Drop: $${estimateDrop} [$${toFixedNumber(total - estimateDrop, 0)} Remaining]\nShift Drop: $${shiftDrop}\n===========\n`);
        prompt('Press enter to start again...');
        console.clear();
    }
    catch(err) {
        console.error(`Something went wrong :( => ${err}`);
        prompt('Press enter to start again...');
        console.clear();
        continue;
    }
}
