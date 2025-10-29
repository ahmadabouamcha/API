//5-
// You can create an API using Express in Node.js
const express = require('express');
// To work with Excel files
const XLSX = require('xlsx');
// To allow requests from the browser (handle CORS)
const cors = require('cors');

const app = express();
//use =>middlware : li bttnfaz  every singleetime you call any endpoint in your API
app.use(cors());
app.use(express.json());


const FILE = 'data.xlsx';
const SHEET = 'students';

function readAll() {
  const wb = XLSX.readFile(FILE);
  const ws = wb.Sheets[SHEET];
  return XLSX.utils.sheet_to_json(ws, { defval: '' });
}

function writeAll(rows) {
  const wb = XLSX.readFile(FILE);//XLSX.readFile(FILE) reads the Excel file from disk into memory
  const ws = XLSX.utils.json_to_sheet(rows, { header: ['name','unit'] }); // bt7wal rows mnjson to sheet ma3 headers 
  wb.Sheets[SHEET] = ws;// y3ni workbook demnou shett li esma SHEET b3mol replace bchil klchi adim b7at li jedid
  XLSX.writeFile(wb, FILE);// save
}

app.get('/heartbeat', (req, res) => {
  res.send('API is runniung')
});

app.get('/students', (req, res) => {
  try {// try and catch l2nou momkn ysir fi 8latt 5ata2 wered ma ykoun mwejoud file 
    const rows = readAll();// by3mol return la kl m7twa 
    res.json(rows);// btb3at json mtl ma hewi la 3enda 
  } catch (e) {
    res.status(500).json({ error: 'READ_FAILED', details: String(e) });//status(500) technical error 
  }
});
//postman ma by3rof la codee wallh s5an hewi 3l2etou ma3 API hewi b3yat la API li hewi brou7 3al excel file bjib data mn excel 

app.post('/students', (req, res) => {// bt5od mni data hydi w btb3ta la excel btzidhom 
  try {    
    const rows = readAll();
    const item = { name: req.body.name, uni: req.body.uni };// bt3tbra mn user 
    rows.push(item);
    writeAll(rows);// bttboch fo2 abel
    res.status(201).json(item);// 201 mche 7al bas ana ma ra7 red chi
  } catch (e) {
    res.status(500).json({ error: 'WRITE_FAILED', details: String(e) });
  }
});

app.put('/students', (req, res) => {// 3adel bchii :put=>Update existing data completely
  try {
    const rows = readAll(); // eryna m7twa excel   
    console.log(rows);
    console.log(`Searching for ${req.body.name}`);
    const idx = rows.findIndex(r => r.name == req.body.name);//  ra7 ychouf aya index mwejoud heda esm 
    console.log(idx);
    if (idx === -1) return res.status(404).json({ error: 'NOT_FOUND' });// iza -1 mnou mwejoud bwa2af

    rows[idx] = {// 3am y3mol update hon la data la li 3endou esm 
      name: req.body.name,
      uni: req.body.uni
    };
    writeAll(rows); //Update the Excel file with the new rows data.
    res.json(rows[idx]);//sends a JSON response to the client.
  } catch (e) {
    res.status(500).json({ error: 'WRITE_FAILED', details: String(e) });
  }
});
// hala2 akid enou dawer 3a 7ada bel name 8lat lezm ykoun bel id 
app.delete('/students', (req, res) => {
  try {
    
    const rows = readAll();
    const idx = rows.findIndex(r => r.name === req.body.name);
    if (idx === -1) return res.status(404).json({ error: 'NOT_FOUND' });

    const removed = rows.splice(idx, 1)[0];// splice() is a JavaScript array method that removes items from an array
    // idx → the position in the array where you want to start removing.
    // 1 → number of elements to remove (here, just one)
    writeAll(rows);
    res.json({ deleted: removed });
  } catch (e) {
    res.status(500).json({ error: 'WRITE_FAILED', details: String(e) });
  }
});

app.listen(3000, () => console.log('API on http://localhost:3000'));
// hala2 bt3mol run bel command la server .js and jarab bel postman


// hala2 hadaf enou e3mol html y3mol heda chi 
// aw 7et hal API online 
// la enou 3al github bas byn7at HTML ,css, javascript ma byn7at nODE.js code 


//CORS:Cross Origin Resource Sharing
// browser bas if you  try to open Html page be domain esmou ahmad.com (site eli  b2lbou page li eli rasam li browser chou katab ana bel html )
//  browser ma b5alik t3yat la API ela iza mwejoud 3a nafes site 
//The browser does NOT allow your website (frontend)
// to call APIs from another site or port,
// unless that API explicitly says “It’s okay.

// Example
// Your setup:
// Frontend → http://localhost:3000 (heda site li bt7tou 3al browser)
// Backend → http://localhost:5000  
// When your frontend does:
// fetch('http://localhost:5000/data')// 3am n3yat la API mnou nafes api aw site y3ni 
// The browser stops it and says:
// Access to fetch at 'http://localhost:5000/data' from origin 'http://localhost:3000' has been blocked by CORS policy.
// Why ❓
// Because:
// localhost:3000 ≠ localhost:5000
// (different origin, meaning different port)
// So the browser blocks it — not Node.js, not your code —
// the browser security policy itself

//cors is th solution
//The cors package in Node.js / Express plays a very specific and important role:
//it helps your server tell the browser that certain websites are allowed to access its API
// npm i cors
//put in the server.js:li hewi m7al li badak tjib mnou API li hewi file li n7na fi hala2 
//import cors from 'cors';
//app.use(cors());