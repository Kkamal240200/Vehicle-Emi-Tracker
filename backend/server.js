const express = require("express");
const cors = require("cors");

const vehicles = require("./data/vehicle");

const app = express();

app.use(cors());

app.get("/", (req, res) => {
  res.send("Vehicle EMI API Running");
});

app.get("/api/vehicle/:vehicleNo", (req, res) => {

  const vehicle = vehicles.find(
    (v) =>
      v.vehicleNo.toLowerCase() ===
      req.params.vehicleNo.toLowerCase()
  );

  if (!vehicle) {
    return res.status(404).json({
      message: "Vehicle Not Found"
    });
  }

  res.json(vehicle);
});

app.listen(5000, () => {
  console.log("Server Running On Port 5000");
});
