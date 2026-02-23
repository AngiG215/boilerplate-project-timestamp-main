var express = require('express');
var app = express();
var cors = require('cors');

// Configuración básica
app.use(cors({optionsSuccessStatus: 200}));
app.use(express.static('public'));

// Ruta principal (página de inicio)
app.get("/", function (req, res) {
  res.sendFile(__dirname + '/views/index.html');
});

// --- TUS RUTAS DE API ---

// 1. Manejar el caso de fecha vacía
app.get("/api", (req, res) => {
  res.json({
    unix: new Date().getTime(),
    utc: new Date().toUTCString()
  });
});

// 2. Manejar fechas específicas
app.get("/api/:date", (req, res) => {
  let dateParam = req.params.date;

  // Si son solo números, convertir a entero (Unix Timestamp)
  if (/^\d+$/.test(dateParam)) {
    dateParam = parseInt(dateParam);
  }

  let date = new Date(dateParam);

  if (date.toString() === "Invalid Date") {
    res.json({ error: "Invalid Date" });
  } else {
    res.json({
      unix: date.getTime(),
      utc: date.toUTCString()
    });
  }
});

// Escuchar en el puerto
var listener = app.listen(process.env.PORT || 3000, function () {
  console.log('Your app is listening on port ' + listener.address().port);
});