let id = sessionStorage.getItem("roomId")
let roomDetails = document.querySelector(".left")
fetch(`https://hotelbooking.stepprojects.ge/api/Rooms/GetRoom/${id}`)
.then( res => res.json())
.then(data => {
    console.log(data);
    roomDetails.innerHTML = ` <img src="${data.images[0].source}" alt="">
            <h2>${data.name}</h2>
            <p>Price: ${data.pricePerNight}$</p>`
})


function bookRoom(e) {
    e.preventDefault()
   
    let formInfo = new FormData(e.target)
    let finalForm = Object.fromEntries(formInfo)

    finalForm.roomID = id
    console.log(finalForm);

    fetch("https://hotelbooking.stepprojects.ge/api/Booking", {
        method: "POST",
        headers: {
            accept: '*/*',
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(finalForm)
    }).then(res => res.text())
    .then(data => {
        console.log(data);
        
    })
    
}



