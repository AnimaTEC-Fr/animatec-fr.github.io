/* AnimaTEC — version 2.0
 * Navigation au clavier. Les liens HTML restent utilisables sans JavaScript.
 */
"use strict";

// Ignorer les raccourcis du navigateur et les champs de saisie.
document.addEventListener("keydown", function (event) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) {
        return;
    }
    if (event.target.closest("input, textarea, select, [contenteditable]")) {
        return;
    }

    // Sélectionner la destination selon la flèche utilisée.
    let direction;
    if (event.key === "ArrowRight") {
        direction = "next";
    } else if (event.key === "ArrowLeft") {
        direction = "prev";
    } else {
        return;
    }

    const lien = document.querySelector(`a[rel="${direction}"]`);
    if (lien) {
        event.preventDefault();
        window.location.href = lien.href;
    }
});
