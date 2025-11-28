const url = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.json";
const dropdowns = document.querySelectorAll(".dropdown select");
const btn=document.querySelector("#btn");

dropdowns.forEach(select => {
    Object.keys(countryList).forEach(code => {
        const option = document.createElement("option");
        option.innerText = code;
        option.value = code;
        
        if ((select.name === "from" && code === "USD") || (select.name === "to" && code === "INR")) {
            option.selected = true;
        }
        select.append(option);
    });

    select.addEventListener("change", (evt) => {
        updateFlag(evt.target);
    });
});

const updateFlag = (element) => {
    const currCode = element.value;
    const countryCode = countryList[currCode];
    const newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
    const img = element.parentElement.querySelector("img");
    img.src = newSrc;
};
btn.addEventListener("click",(evt)=>{
    evt.preventDefault();
     let amount=document.querySelector(".amount input");
     let amountValue=amount.value;
     if(amountValue===""||amountValue<1){
        amountValue=1;
        amount.value="1";
     }
     
     const fromCurr = document.querySelector(".dropdown select[name='from']").value.toLowerCase();
     const toCurr = document.querySelector(".dropdown select[name='to']").value.toLowerCase();
     
     const URLC=`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${fromCurr}.json`;
     
     fetch(URLC)
        .then(res => res.json())
        .then(data => {
            const exchangeRate = data[fromCurr][toCurr];
            const convertedAmount = (amountValue * exchangeRate).toFixed(2);
            const msgDiv = document.querySelector(".msg");
            msgDiv.innerText = `${amountValue} ${fromCurr.toUpperCase()} = ${convertedAmount} ${toCurr.toUpperCase()}`;
        })
        .catch(error => {
            console.error("Error fetching exchange rate:", error);
            alert("Failed to fetch exchange rate. Please try again.");
        });
})