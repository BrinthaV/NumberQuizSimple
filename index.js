

function displayTime()
{
    let date = new Date();
    let hours=date.getHours();
    let minutes=date.getMinutes();
    let seconds = date.getSeconds();
    let year = date.getFullYear();
    let month = date.getMonth() + 1;
    let day = date.getDate();

    let session = "AM";
    if(hours == 12)
    {
        session = "PM";
    }
    if(hours > 12)
    {
        hours = hours-12;
        session = "PM";
    }
    hours = hours >= 10 ? hours : "0"+hours;
    minutes = minutes >= 10 ? minutes : "0"+minutes;
    seconds = seconds >= 10 ? seconds : "0"+seconds;
    month = month >= 10 ? month : "0"+month;
    day = day >= 10 ? day : "0"+day;
    const time = `${hours}:${minutes}:${seconds} ${session}`;
    const todayDate = `${day}:${month}:${year}`;
    document.getElementById("date").innerHTML = "Date - " +todayDate;
    document.getElementById("time").innerHTML = "Time - " +time;
}

//function for socialMedia Count increment
    
const countResult = document.querySelectorAll('.counter');
const speed = 200;
countResult.forEach(counterNumber=> 
{
    const updateCount=()=>
    {
        const target = +counterNumber.getAttribute('data-target');
        const count = +counterNumber.innerText;
        const inc=target/speed;        
        if(count<target){
            counterNumber.innerText=count+inc;
            setTimeout(updateCount,10);
        }else{
            counterNumber.innerText=target;
        }
    }
    updateCount();
    
})


//Code for running time backward (reduce countdown)
//function countDown(){

/*const hrs = document.querySelector("#hours");
const minutes = document.querySelector("#minutes");
const seconds = document.querySelector("#seconds");
// Converting string to required date format
let examDuration = new Date().getMinutes();
console.log("currentTime>>>"+examDuration);
examDuration.setMinutes(examDuration.getMinutes() + 2); 


console.log("examDuration>>>"+examDuration);

let format = new Date(`${examDuration} 00:00`);
console.log("format>>>"+format);

const difference=currentDate-examDuration;



console.log("difference>>>"+difference);*/



