const products = require('./products');

const businessInfo = {
  name: "TechZone Store",

  // Ubicaciones
  locations: [
    {
      name: "Sucursal Centro",
      address: "Zona 1, Ciudad",
      phone: "+502 1234 5678",
      schedule: "Lunes a Viernes 9am - 7pm"
    },
    {
      name: "Sucursal Mall",
      address: "Centro Comercial MegaPlaza",
      phone: "+502 8765 4321",
      schedule: "Lunes a Domingo 10am - 9pm"
    }
  ],

  // Horarios generales
  generalSchedule: {
    monday_friday: "9:00 AM - 7:00 PM",
    saturday: "10:00 AM - 6:00 PM",
    sunday: "10:00 AM - 4:00 PM"
  },

  products
};

module.exports = businessInfo;