
document.getElementById("registration").addEventListener("submit", function (event) {

    event.preventDefault();

    let heslo = document.getElementById("heslo").value;
    let heslo2 = document.getElementById("heslo2").value;
    let email = document.getElementById("email").value;

    if (heslo === "" || heslo2 === "" || email === "") {
        alert("Prosím, vyplňte všechna pole.");
    }
    else if (!email.includes("@") || !email.includes(".")) {
        alert("Zadejte správný e-mail!");
    }
    else if (heslo.length < 6) {
        alert("Heslo musí mít alespoň 6 znaků!");
    }
    else if (heslo !== heslo2) {
        alert("Hesla se neshodují!");
    }
    else {
        alert("Registrace proběhla úspěšně!");
    }

});
