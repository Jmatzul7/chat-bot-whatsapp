const businessInfo = require('../data/business-info');

class ProductService {

  static findProductInMessage(message) {
    const msg = message.toLowerCase();

    return businessInfo.products.find(p =>
      msg.includes(p.name.toLowerCase())
    );
  }

  static detectCategory(message) {
    const msg = message.toLowerCase();

    if (msg.includes('celular') || msg.includes('teléfono') || msg.includes('smartphone')) return 'phone';
    if (msg.includes('laptop') || msg.includes('computadora') || msg.includes('pc')) return 'laptop';
    if (msg.includes('audífono')) return 'audio';
    if (msg.includes('mouse')) return 'mouse';
    if (msg.includes('teclado')) return 'keyboard';
    if (msg.includes('monitor')) return 'monitor';

    return null;
  }

  static detectBrand(message) {
    const msg = message.toLowerCase();

    const brands = [...new Set(businessInfo.products.map(p => p.brand.toLowerCase()))];

    return brands.find(b => msg.includes(b)) || null;
  }
}

module.exports = ProductService;