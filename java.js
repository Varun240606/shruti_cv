document.getElementById("download-link").addEventListener("click", function() {});
(function() {
    var path = window.location.pathname.split("/").pop() || "index.html";
    if (!path) path = "index.html";
    document.querySelectorAll(".navbar a").forEach(function(a) {
        a.classList.remove("active");
        if (a.getAttribute("href") === path) a.classList.add("active");
    });
})();
