const businessInfo = require('../data/business-info');
const ProductService = require('./product-service');

class ResponseService {

  static getLocationsResponse() {
    let response = "🏪 *Nuestras sucursales tecnológicas:*\n\n";

    businessInfo.locations.forEach((loc, index) => {
      response += `*${index + 1}. ${loc.name}*\n`;
      response += `📍 ${loc.address}\n`;
      response += `📞 ${loc.phone}\n`;
      response += `🕐 ${loc.schedule}\n\n`;
    });

    return response + "¿Quieres indicaciones para llegar a alguna?";
  }

  static getScheduleResponse() {
    return `🕐 *Horario de atención:*\n\n` +
      `Lunes a Viernes: ${businessInfo.generalSchedule.monday_friday}\n` +
      `Sábados: ${businessInfo.generalSchedule.saturday}\n` +
      `Domingos: ${businessInfo.generalSchedule.sunday}\n\n` +
      `💻 ¡Te esperamos para ayudarte con tu tecnología!`;
  }

  static getPriceResponse(message) {
    const product = ProductService.findProductInMessage(message);

    if (product) return this.formatProductPrice(product);

    let response = "💰 *Precios de productos tecnológicos:*\n\n";

    businessInfo.products.forEach(p => {
      response += `*${p.name}*\n`;
      response += `💵 $${p.price}\n`;
      response += `${p.available ? '✅ Disponible' : '❌ Agotado'}\n\n`;
    });

    return response;
  }

  static getAvailabilityResponse(message) {
    const product = ProductService.findProductInMessage(message);

    if (product) return this.formatProductAvailability(product);

    let response = "📦 *Estado de inventario:*\n\n";

    businessInfo.products.forEach(p => {
      response += `*${p.name}*: ${p.available ? '✅ Disponible' : '❌ Agotado'}\n`;
    });

    return response;
  }

  static getProductInfoResponse(message) {
    const product = ProductService.findProductInMessage(message);

    if (product) return this.formatProductDetails(product);

    let response = "🖥️ *Catálogo tecnológico:*\n\n";

    businessInfo.products.forEach(p => {
      response += `• ${p.name} - $${p.price}\n`;
    });

    return response + "\nEscribe el nombre del producto para más detalles.";
  }

  static getCategoryResponse(message) {
    const category = ProductService.detectCategory(message);

    if (!category) {
      return "🤔 No identifiqué la categoría. Puedes decir: celulares, laptops, etc.";
    }

    const filtered = businessInfo.products.filter(p => {
      const name = p.name.toLowerCase();

      if (category === "phone") return name.includes("iphone") || name.includes("galaxy");
      if (category === "laptop") return name.includes("laptop");
      if (category === "audio") return name.includes("audífono");
      if (category === "mouse") return name.includes("mouse");
      if (category === "keyboard") return name.includes("teclado");
      if (category === "monitor") return name.includes("monitor");
    });

    if (filtered.length === 0) {
      return "❌ No hay productos en esa categoría.";
    }

    let response = "📦 *Productos disponibles:*\n\n";

    filtered.forEach(p => {
      response += `*${p.name}*\n💰 $${p.price}\n${p.available ? "✅ Disponible" : "❌ Agotado"}\n\n`;
    });

    return response;
  }

  static getBrandResponse(message) {
    const brand = ProductService.detectBrand(message);

    if (!brand) {
      return "🤔 No encontré esa marca.";
    }

    const filtered = businessInfo.products.filter(p =>
      p.brand.toLowerCase() === brand.toLowerCase()
    );

    let response = `🏷️ *Productos marca ${brand}:*\n\n`;

    filtered.forEach(p => {
      response += `*${p.name}*\n💰 $${p.price}\n${p.available ? "✅ Disponible" : "❌ Agotado"}\n\n`;
    });

    return response;
  }

  static getGreetingResponse() {
    return "👋 ¡Hola! Bienvenido a *TechStore* 💻\n\n" +
      "Puedo ayudarte con:\n" +
      "📍 Ubicaciones\n🕐 Horarios\n💰 Precios\n📦 Stock\n🖥️ Productos\n\n" +
      "¿Qué producto estás buscando?";
  }

  static getDefaultResponse() {
    return "🤔 No entendí tu consulta.\n\n" +
      "Puedes preguntar por:\n" +
      "• Laptops\n• Celulares\n• Accesorios\n• Precios\n\n" +
      "Ejemplo: *'precio de laptop'*";
  }

  static formatProductPrice(product) {
    return `💰 *${product.name}*\n\n` +
      `Precio: $${product.price}\n` +
      `Estado: ${product.available ? 'Disponible' : 'Agotado'}`;
  }

  static formatProductAvailability(product) {
    let response = `📦 *${product.name}*\n\n`;

    if (product.available) {
      response += "✅ Disponible\n\n";
      response += `Marca: ${product.brand}\n`;
      response += `RAM: ${product.ram}\n`;
      response += `Almacenamiento: ${product.storage}\n`;
      response += `Precio: $${product.price}\n`;
    } else {
      response += "❌ Agotado\n";
    }

    return response;
  }

  static formatProductDetails(product) {
    return `🖥️ *${product.name}*\n\n` +
      `Marca: ${product.brand}\n` +
      `RAM: ${product.ram}\n` +
      `Almacenamiento: ${product.storage}\n` +
      `Precio: $${product.price}\n` +
      `Disponibilidad: ${product.available ? 'Sí' : 'No'}`;
  }
}

module.exports = ResponseService;