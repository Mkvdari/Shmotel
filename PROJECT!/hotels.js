let section = document.querySelector("section")

fetch("https://hotelbooking.stepprojects.ge/api/Hotels/GetAll")
    .then(res => res.json())
    .then(data => data.forEach(item => section.innerHTML += card(item)))



function card(item) {
    return `<div class="card" style="width: 18rem; margin-top: 120px;">
  <img src="${item.featuredImage}" class="card-img-top" alt="...">
  <div class="card-body">
    <h5 class="card-title">${item.name}</h5>
    <p class="card-text">${item.address}</p>
    <p class="card-text">${item.city}</p>
    <button onclick="gotoHotelRooms(${item.id})" class="btn btn-primary">View Rooms</button>
  </div>
</div>`
}



function gotoHotelRooms(id) {
    sessionStorage.setItem("roomId", id)
    window.location.href = "./hotelroom.html"
}