function namaz(){
  let country = document.getElementById("country").value;
  let city = document.getElementById("city").value;
 fetch(`https://api.aladhan.com/v1/timingsByCity?city=${city}&country=${country}&method=1`)
.then(function (res){
return res.json()
}).then(function (api){
   console.log(api) 
let t = api.data.timings;
   document.getElementById("result").innerHTML = `
   
   <h3 id="results"><span>Prayer  Timings  for   ${city}, ${country}</h3>
   <div class="div">
        <p><strong><span>Fajr: </strong> </span>  ${t.Fajr}</p><br>
        <p><strong><span>Dhuhr:</strong></span> ${t.Dhuhr}</p><br>
        <p><strong><span>Asr:</strong> </span>${t.Asr}</p><br>
        <p><strong><span>Maghrib:</strong></span> ${t.Maghrib}</p><br>
        <p><strong><span>Isha:</strong> </span>${t.Isha}</p> </div>
   
   `;
}).catch(function (error){
    console.log(error)
})

}