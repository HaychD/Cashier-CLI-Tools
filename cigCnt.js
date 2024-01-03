"use strict";

// Requirements => Be able to read/write to files, Be able to make a CLI app.
var prompt = require('prompt-sync')({sigint: true});
var fs = require("fs");
// End of requirements

const cigFile = "cigDB.json";
var cigDb = {}; // Will contain the UPC as key and description as value.
var cigCnt = {}; // Will contain the description as key and amount bought as value.

// First check if the cigDB file exists, if not create, if so parse to local variable.
if(!fs.existsSync(cigFile))
fs.appendFileSync(cigFile, '{}');
else
cigDb = JSON.parse(fs.readFileSync(cigFile));

// Start an infinite loop in which will prompt for cmd inputs and handled by a separate function.
while(true) {
    var cmd = prompt('dash-cmd > ', '-h');
    handleDashCmd(cmd.toLowerCase());
}

/**
 * @param {String} str 
 * @returns {Boolean}
 */
function isNumeric(str) {
    return /^\d+$/.test(str);
}

/**
 * @param {String} cmd 
 */
function handleDashCmd(cmd) {
    switch(cmd) {
        case "help":
        case "-h":
            console.log('\nCommand List\n====================\n-h/help - Shows list of commands.\ncls/clear - Simply clears your console.\ncigdblist - Shows current cigs in local DB.\ncigcntlist - Shows current cigs w/amount from count list.\ncigadd - Allows imports of cigs to local DB.\ncigcnt - Initiates UPC scan to add onto cig count list.\n\t* q/quit/e/exit - Exits cig counter.\n\t* show - Same as "cigcntlist" cmd.\n====================\n');
            break;
        case "cls":
        case "clear":
            console.clear();
            break;
        case "cigdblist":
            if(Object.keys(cigDb).length <= 0) {
                console.log('Currently no cigarettes logged in DB.\n');
                break;
            }
        
            var cigList = "";

            for(var upc in cigDb)
            cigList += `${upc} - ${cigDb[upc]}\n`;

            console.log(`\nCigarette DB List\n==========================\n${cigList.trimEnd()}\n==========================\n`);
            break;
        case "cigcntlist":
            if(Object.keys(cigCnt).length <= 0) {
                console.log('Currently no cigs logged in count list.\n');
                break;
            }

            var cntList = "";
            var entries = Object.entries(cigCnt);

            for(var i = 0; i < entries.length; i++)
            cntList += `${entries[i][0]} - ${entries[i][1]}\n`;

            console.log(`\nCigarette Count List\n===============================\n${cntList.trimEnd()}\n===============================\n`);
            break;
        case "cigadd":
            console.log('\n======================\nCigarette DB Insertion\n======================\n');
            
            while(true) {
                var cigUpc = prompt('UPC => ').trim();
                var cigDesc = "";

                if(cigDb[cigUpc] || cigUpc.length <= 3 || !isNumeric(cigUpc)) {
                    console.log('Please enter a unique UPC code to add to DB.\n');
                    continue;
                }

                while((cigDesc = prompt('Description => ').toUpperCase().trim()).length <= 0)
                console.log('Please enter a valid Description of the item.\n');

                // Once data collected, add to local variable and write to cigDB json file.
                cigDb[cigUpc] = cigDesc;
                fs.writeFileSync(cigFile, JSON.stringify(cigDb, null, 4));
                console.log(`\n====================\nSuccessfully Inserted:\n${cigUpc}\n====================`);
                
                if(prompt('Would you like to add another? [Y/n]: ', 'y').toLowerCase().trim() === 'n') {
                    console.clear();
                    break;
                }
            }
            break;
        case "cigcnt":
            console.log('\n======================\nCigarette Counter\n======================\n');

            while(true) {
                var cigUpc = prompt('SUB-CMD/UPC => ').toLowerCase().trim();

                // Allow client to quit the counter and retun to dash.
                if(cigUpc === 'q' || cigUpc === 'quit' || cigUpc === 'e' || cigUpc === 'exit') {
                    console.clear();
                    break;
                }

                // Allow client to view cig list w/out exiting to dash.
                if(cigUpc === 'show') {
                    handleDashCmd('cigcntlist');
                    continue;
                }

                if(!cigDb[cigUpc] || cigUpc.length <= 3 || !isNumeric(cigUpc)) {
                    console.log('Please enter a valid cigarette UPC code.\n');
                    continue;
                }

                // Cigarette UPC was found in local DB, add += 1 to cigCnt object in which contains the cig name.
                // First check if the specified cig is on the list, if not set 1, otherwise do += 1.
                if(!cigCnt[cigDb[cigUpc]])
                cigCnt[cigDb[cigUpc]] = 1;
                else
                cigCnt[cigDb[cigUpc]] += 1;

                console.log(`\n====================\nAdded +1 to\n${cigDb[cigUpc]} (~${cigCnt[cigDb[cigUpc]]})\n====================\n`);
            }
            break;
        default:
            console.log(`Invalid dash-cmd found => ${cmd}`);
    }
}