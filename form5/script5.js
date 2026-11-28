document.getElementById("nahravani").addEventListener("submit", function (event) {

    event.preventDefault();

    let jmeno = document.getElementById("jmeno").value;
    let soubor = document.getElementById("soubor").files[0];

    if (jmeno === "" || soubor === undefined) {
        alert("Prosím, vyplňte jméno a vyberte soubor");
    }
    else if (soubor.type !== "image/jpg" &&
             soubor.type !== "image/png" &&
             soubor.type !== "image/gif") {
        alert("Vyberte obrázek ve formátu JPG, PNG nebo GIF!");
    }
    else if (soubor.size > 5 * 1024 * 1024) {
        alert("Soubor je příliš velký. Maximální velikost je 5 MB.");
    }
    else {
        alert(
            "Soubor byl úspěšně ověřen!\n" 
        );
    }

});
