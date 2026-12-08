const kaart = L.map("kaart").setView([51.30677118195571, 4.404391004140288], 10);
L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
maxZoom: 19,
attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>-bijdragers'
}).addTo(kaart);
L.marker([51.30677118195571, 4.404391004140288]).addTo(kaart).bindPopup("AP Hogeschool, Ellermanstraat 33");