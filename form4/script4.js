document.getElementById("objednavka").addEventListener("submit", function (event) {

    event.preventDefault();

    let produkt = document.getElementById("produkt").value;
    let pocet = document.getElementById("pocet").value;
    let doprava = document.getElementById("doprava").value;

    if (produkt === "" || pocet === "" || doprava === "") {
        alert("Prosím, vyplňte všechna pole.");
    }
    else if (pocet <= 0) {
        alert("Počet kusů musí být alespoň 1.");
    }
    else {

        let cena = 0;

        if (produkt === "Tričko") {
            cena = 300;
        }
        else if (produkt === "Mikina") {
            cena = 700;
        }
        else if (produkt === "Kalhoty") {
            cena = 500;
        }

        let celkem = cena * pocet + Number(doprava);

        alert(
            "Objednávka byla úspěšně odeslána!\n"
        );

    }

});
