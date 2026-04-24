document.addEventListener("DOMContentLoaded", function () {
    var form = document.querySelector("form");

    if (form && window.location.pathname.split("/").pop() === "contact.html") {
        form.addEventListener("submit", function (event) {
            event.preventDefault();
            alert("Pesan Anda telah dikirim. Pihak sekolah akan menindaklanjuti informasi yang Anda berikan.");
            form.reset();
        });
    }
});
