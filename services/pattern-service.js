class PatternService {
  constructor() {
    this.patterns = {
      locations: [
        /ubicaci[o|ó]n(es)?/i,
        /d[o|ó]nde (est[a|á]n|queda(n)?)/i,
        /sucursal(es)?/i,
        /direcci[o|ó]n(es)?/i,
        /tienda(s)?/i,
        /local(es)?/i
      ],

      schedule: [
        /horario(s)?/i,
        /a qu[e|é] (hora|horas)/i,
        /cu[a|á]ndo (abren|cierran)/i,
        /atenci[o|ó]n/i
      ],

      price: [
        /precio(s)?/i,
        /cu[a|á]nto (cuesta|vale)/i,
        /costo(s)?/i,
        /valor(es)?/i,
        /\$\d+/
      ],

      availability: [
        /disponibilidad/i,
        /(hay|tienen) stock/i,
        /(hay|tienen) disponible(s)?/i,
        /agotado/i
      ],

      product: [
        /laptop/i,
        /computadora/i,
        /pc/i,
        /celular/i,
        /smartphone/i,
        /tablet/i,
        /monitor/i,
        /teclado/i,
        /mouse/i,
        /audifonos/i,
        /producto(s)?/i
      ],

      greeting: [
        /hola/i,
        /buenos (d[i|í]as|tardes|noches)/i,
        /buen d[i|í]a/i,
        /saludos/i,
        /qui[e|é]nes son/i
      ],
      category: [
        /celular(es)?/i,
        /tel[e|é]fono(s)?/i,
        /smartphone(s)?/i,
        /laptop(s)?/i,
        /computadora(s)?/i,
        /pc(s)?/i,
        /aud[i|í]fono(s)?/i,
        /mouse/i,
        /teclado/i,
        /monitor(es)?/i
      ],

      brand: [
        /apple/i,
        /samsung/i,
        /hp/i,
        /lenovo/i,
        /sony/i,
        /logitech/i,
        /lg/i,
        /redragon/i
      ]
    };
  }

  match(message, patterns) {
    if (!patterns) return false;
    return patterns.some(pattern => pattern.test(message));
  }
}

module.exports = PatternService;