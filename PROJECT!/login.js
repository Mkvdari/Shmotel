function register(e) {
    e.preventDefault()
    let formArea = new FormData(e.target)
    let finalForm = Object.fromEntries(formArea)

    fetch("https://api.everrest.educata.dev/auth/sign_up", {
        method: "POST",
        headers: {
            accept: 'application/json',
            "Content-Type": "application/json"
        },
        body: JSON.stringify(finalForm)
    }).then(res => res.json())
        .then(data => {
            console.log(data);

        })
}


function login(e) {
    e.preventDefault()
    let formArea = new FormData(e.target)
    let finalForm = Object.fromEntries(formArea)

    fetch("https://api.everrest.educata.dev/auth/sign_in", {
        method: "POST",
        headers: {
            accept: 'application/json',
            "Content-Type": "application/json"
        },
        body: JSON.stringify(finalForm)
    }).then(res => res.json())
        .then(data => {
            console.log(data);
            Cookies.set("user", data.access_token)
        })
}



function gotoProfile() {
    if(Cookies.get("user")) {
        window.location.href = "./profile.html"
    }
    else {
        alert("ჯერ გაიარე ავტორიცაზია")
    }
}