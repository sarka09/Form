document.getElementById("login").addEventListener("submit", function (event) {

    event.preventDefault();

    let email = document.getElementById("email").value;
    let heslo = document.getElementById("heslo").value;

    if (email === "" || heslo === "") {
        alert("Prosím, vyplňte všechna pole.");
    }
    else if (!email.includes("@") || !email.includes(".")) {
        alert("Zadejte správný e-mail!");
    }
    else if (heslo.length < 6) {
        alert("Heslo musí mít alespoň 6 znaků!");
    }
    else {
        alert("Zadejte ověřovací kód. (1234)");

        document.getElementById("login").style.display = "none";
        document.getElementById("overeni").style.display = "block";
    }

});


document.getElementById("overeni").addEventListener("submit", function (event) {

    event.preventDefault();

    let kod = document.getElementById("kod").value;

    if (kod === "") {
        alert("Prosím, zadejte ověřovací kód.");
    }
    else if (kod === "1234") {
        alert("Přihlášení proběhlo úspěšně!");
    }
    else {
        alert("Nesprávný ověřovací kód!");
    }

});
