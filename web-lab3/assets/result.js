"use strict";

document.getElementById("return-link").addEventListener("click", event => {
    event.preventDefault();
    document.getElementById("return-form").requestSubmit();
});
