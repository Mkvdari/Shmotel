 
let section = document.querySelector("section")


function allRooms() {
    section.innerHTML = ""
    fetch("https://hotelbooking.stepprojects.ge/api/Rooms/GetAll")
.then( (res) => res.json())
.then( (data) => data.forEach( (item) => section.innerHTML += card(item) ))

 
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


function filterRooms(e) {
    e.preventDefault()
    let formInfo = new FormData(e.target)
    let finalForm = Object.fromEntries(formInfo)
    section.innerHTML = ""




    fetch('https://hotelbooking.stepprojects.ge/api/Rooms/GetFiltered', {
        method: "POST",
        headers: {
            accept: 'text/plain',
            "Content-Type": 'application/json'
        },
        body: JSON.stringify(finalForm)

    }).then(res => res.json())
 .then( (data) => data.forEach( (item) => section.innerHTML += card(item) ))
    
}