//1-//read.js: by2ra mn excel w bytba3 m7twehom bel console
// wel  code ra7 7etou be API => mchn 3ytlou mn postman =>postman bas tjrib testing bokra btsir t3yat mn html  aw ymkin mn mobile app
//vs code, figma , openAI ,claud :mktoub bel javascript => bas 3aber platform esma electron :https://electronjs.org/
// vs code 3endou helper bs3adak bel javascript



const fs = require('fs');//the built-in 'fs' module to interact with the file system
const XLSX = require('xlsx');//the 'xlsx' library to read and manipulate Excel files


//Define the Excel file name you want to work with
const file = 'data.xlsx';// esam file excel badak tcht8al fih 

// If file does not exist yet, stop here for now
if (!fs.existsSync(file)) { // check if the file does NOT exist
  console.log('No Excel file yet. Create it in Stage 2.'); // show a message
  process.exit(0); // stop the program//Stops the Node.js program immediately ma b3oud bkmal: (exit successfully” (no error).)
}//process.exit(1)=(ended with an error.) fi program teni bkoun nater ntjit hyda li program byt7rak 3a asesou

//how i can use xlsx npm package to read file data.xlsx(heda sou2al la chatgpt la y3tik chou lezm t3mol)
const wb = XLSX.readFile(file);// Read the Excel file into a workwbbook object

const sheetName = wb.SheetNames[0];// Get the first sheet name from the wb (workbook) enta fi t5la2 ad ma badak sheet deman excel => hon 5adena esm awel sheet

const ws = wb.Sheets[sheetName];//// Get the worksheet data using the sheet name( jib sheet le name la sheet hewi sheetname(variable m7twi ye3ni))

const rows = XLSX.utils.sheet_to_json(ws, { defval: '' });// 3am 7awel mn sheet la json 


console.log('Sheet:', sheetName);
console.log(rows);


//control+k+C=> bt3mol comment la part li bt3mla select de8ri 