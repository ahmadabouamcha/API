//2-//now show me how to create  excel file with worksheet

const fs = require('fs');
const XLSX = require('xlsx');

const file = 'another.xlsx';// Define the file name you want to work with
const sheetName = 'items';// Define the sheet name inside the Excel workbook

// Check if  the Excel file not  already  exists in the folder
if (!fs.existsSync(file)) {
  const wb = XLSX.utils.book_new();  // 1. Create a new empty Excel workbook (file container)
  const ws = XLSX.utils.aoa_to_sheet([['id', 'name', 'email']]); // /will become the first row (column titles) ( 3bet ras sf7a  table titles)
  XLSX.utils.book_append_sheet(wb, ws, sheetName);//book_append_sheet =“append (add) a worksheet to a workbook.”( add shett deman book) “Take this worksheet (ws) and add it into this workbook (wb)
                                                  //and give it the name stored in sheetName (like 'items')
  XLSX.writeFile(wb, file);//This line saves (writes) cretae your Excel workbook (wb) as a real file on your computer.
  console.log('Created', file);
} else {
  console.log(file, 'already exists');
}
