//3-// Import xlsx
//import XLSX from 'xlsx';
const XLSX = require('xlsx');


// Step 1: Define the new data for the "students" sheet)( data badou y7ton bel sheet )
const studentsData = [
  { name: 'Alice Johnson', uni: 'Harvard University' },
  { name: 'Bob Smith', uni: 'MIT' },
  { name: 'Charlie Brown', uni: 'Stanford University' },
];

// Step 2: Try reading the existing workbook (or create a new one if not found)
let workbook;
try {
  workbook = XLSX.readFile('data.xlsx');// chouf iza file mewjoud
  console.log('✅ Existing workbook loaded.');
} catch (err) {// aya error bsir bynzal 3ali ta7t by3mol catch
  console.log('⚠️ No existing file found. Creating a new workbook.');
  workbook = XLSX.utils.book_new();// iza ma le2a by3mol we7d jedid
}

// Step 3: Convert data to a worksheet
const studentSheet = XLSX.utils.json_to_sheet(studentsData);

// Step 4: Check if "students" sheet exists — replace or append
const sheetName = 'students';
//workbook contains an array called SheetNames.
const existingSheetIndex = workbook.SheetNames.indexOf(sheetName);//.indexOf()is a JavaScript array method.=>It searches for the value 'students' in the array of sheet names.

if (existingSheetIndex !== -1) {// iza mwejoudi badi t7t data la student li 3endi m7al adem 
  // Replace existing sheet
  workbook.Sheets[sheetName] = studentSheet;
  console.log('🔁 Updated existing "students" sheet.');
} else {
  // Add new sheet
  XLSX.utils.book_append_sheet(workbook, studentSheet, sheetName);
  console.log('🆕 Added new "students" sheet.');
}

// Step 5: Save (overwrite) the workbook
XLSX.writeFile(workbook, 'data.xlsx');
console.log('✅ File saved: data.xlsx');

// Take the workbook in memory and save it as data.xlsx on your computer.”
// If data.xlsx already exists, it will overwrite it.
// If it doesn’t exist, it will create a new Excel file