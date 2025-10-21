let section = document.querySelector("section")


function allRooms() {
    section.innerHTML = ""
    fetch("https://hotelbooking.stepprojects.ge/api/Rooms/GetAll")
.then( (res) => res.json())
.then( (data) =>  {

    let filtered = data.filter(item => item.id < 5)
    
    
    filtered.forEach( (item) => section.innerHTML += card(item) )
})

 
}
 
allRooms()

function card(item) {
    return `<div class="card">
            <img src="${item.images[0].source}" alt="">
            <h2>${item.name}</h2>
            <h5>${item.pricePerNight}$</h5>
            <button onclick="gotoDetails(${item.id})">BOOK NOW</button>
        </div>`
}



function gotoDetails(id) {
    sessionStorage.setItem("roomId", id)
    window.location.href = "./details.html"
}
