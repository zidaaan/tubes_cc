function login() {

    let user = document.getElementById("user").value;
    let pass = document.getElementById("pass").value;

    if(user === "admin" && pass === "12345") {

        localStorage.setItem("login", "true");
        window.location.href = "dashboard.html";

    } else {

        alert("Username atau Password salah!");

    }
}