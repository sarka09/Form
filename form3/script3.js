document.getElementById("duvod").addEventListener("change", function () {

    let duvod = document.getElementById("duvod").value;

    if (duvod === "Jiné") {
        document.getElementById("jinePole").style.display = "block";
    }
    else {
        document.getElementById("jinePole").style.display = "none";
    }

});


document.getElementById("kontakt").addEventListener("submit", function (event) {

    event.preventDefault();

    let jmeno = document.getElementById("jmeno").value;
    let email = document.getElementById("email").value;
    let duvod = document.getElementById("duvod").value;
    let jinyDuvod = document.getElementById("jinyDuvod").value;
    let zprava = document.getElementById("zprava").value;

    if (jmeno === "" || email === "" || duvod === "" || zprava === "") {
        alert("Prosím, vyplňte všechna povinná pole.");
    }
    else if (!email.includes("@") || !email.includes(".")) {
        alert("Zadejte správný e-mail!");
    }
    else if (duvod === "Jiné" && jinyDuvod === "") {
        alert("Prosím, napište vlastní důvod kontaktu.");
    }
    else if (zprava.length < 10) {
        alert("Zpráva musí mít alespoň 10 znaků.");
    }
    else {
        alert(
            "Zpráva byla úspěšně odeslána!\n\n" 
        );
    }

});
