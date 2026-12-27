//  https://api.exchangerate-api.com

//mam told to handle exception if not making dropdown
const apikey = 'c62b75b2e4148e327048068c';

const btn = document.getElementById("btn");
btn.addEventListener("click",
()=>loadTable());

async function loadTable() {
const curr = document.getElementById("curr");
currvalue = curr.value;
const newcurr = document.getElementById("newcurr");
newcurrvalue = newcurr.value;
const amount = document.getElementById("amount");
amountvalue = amount.value;
try{
 const res = await fetch("https://v6.exchangerate-api.com/v6/"+apikey+"/pair/"+currvalue+"/"+newcurrvalue+"/"+amountvalue+"/");
 const rate = await res.json();
    console.log(rate);
    console.log(rate.conversion_result);
    const result = document.getElementById("conversion_result");
    result.textContent = rate.conversion_result;
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}: ${res.statusText}`);
      
    }
    return await res.json();
    } catch (error) {
    // Catches network errors AND thrown HTTP errors
    console.error('Fetch failed:', error.message);
    const result = document.getElementById("conversion_result");
    result.textContent = "Enter valid country code!";
    throw error;
    
  }
 }; 

