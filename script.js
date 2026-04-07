function enviarUbicacion(telefono) {
  if (!navigator.geolocation) {
    alert("La geolocalización no está disponible en este dispositivo.");
    return;
  }

  navigator.geolocation.getCurrentPosition(
    function (position) {
      const lat = position.coords.latitude;
      const lon = position.coords.longitude;

      const mensaje =
        `Hola, encontré a Rick 🐶.\n` +
        `La ubicación donde se la encontró es:\n` +
        `https://maps.google.com/?q=${lat},${lon}`;

      const url = `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`;
      window.open(url, "_blank");
    },
    function () {
      alert("No se pudo obtener la ubicación. Activá el GPS.");
    }
  );
}
