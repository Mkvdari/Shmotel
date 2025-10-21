let section = document.querySelector("section")
let id = sessionStorage.getItem("roomId")



fetch(`https://hotelbooking.stepprojects.ge/api/Hotels/GetHotel/${id}`)
    .then(res => res.json())
    .then(data => data.rooms.forEach(item => section.innerHTML += card(item)))


function card(item) {
    return `<div class="card" style = "margin-top: 120px;">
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