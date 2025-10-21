let section = document.querySelector("section")


function hotelArea() {
    section.innerHTML = ""
    fetch(`https://hotelbooking.stepprojects.ge/api/Booking`)
    .then ((res) => res.json())
    
    .then( (data) => data.forEach( (item) => section.innerHTML += card(item) ))
}

hotelArea()



function card(item) {
    return `<div class="card">
             <img style="width: auto;" src="https://img.freepik.com/premium-vector/hotel-logo-design_423075-16.jpg" alt="">
            <h2>${item.customerName}</h2>
            <h2>${item.customerPhone}</h2>
            <h5>CHECK IN ${item.checkInDate}</h5>
            <h5>CHECK OUT ${item.checkOutDate}</h5>
            <h4>TOTAL PRICE ${item.totalPrice}</h4>
            
        </div>`
}



// function removeFromCart(id) {
//     fetch(`https://hotelbooking.stepprojects.ge/api/Booking/${id}`, {
//         method: "DELETE",
//         headers: {
//             accept: "*/*"
//         }
//     })
//         .then(res => res.text())
//         .then(() => {
//             section.innerHTML = ""
//             hotelArea()

//         })

// }