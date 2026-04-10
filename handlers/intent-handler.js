const PatternService = require('../services/pattern-service');
const ResponseService = require('../services/response-service');

class IntentHandler {
  constructor() {
    this.patternService = new PatternService();
  }

  detectIntent(message) {
    const msg = message.toLowerCase();
    const patterns = this.patternService.patterns;

    if (this.patternService.match(msg, patterns.locations)) return 'locations';
    if (this.patternService.match(msg, patterns.schedule)) return 'schedule';
    if (this.patternService.match(msg, patterns.price)) return 'price';
    if (this.patternService.match(msg, patterns.availability)) return 'availability';
    if (this.patternService.match(msg, patterns.greeting)) return 'greeting';
    if (this.patternService.match(msg, patterns.product)) return 'product_info';
    if (this.patternService.match(msg, patterns.category)) return 'category';
    if (this.patternService.match(msg, patterns.brand)) return 'brand';

    return 'default';
  }

  generateResponse(intent, message) {
    switch (intent) {
      case 'locations': return ResponseService.getLocationsResponse();
      case 'schedule': return ResponseService.getScheduleResponse();
      case 'price': return ResponseService.getPriceResponse(message);
      case 'availability': return ResponseService.getAvailabilityResponse(message);
      case 'product_info': return ResponseService.getProductInfoResponse(message);
      case 'greeting': return ResponseService.getGreetingResponse();
      case 'category': return ResponseService.getCategoryResponse(message);
      case 'brand': return ResponseService.getBrandResponse(message);
      default: return ResponseService.getDefaultResponse();
    }
  }
}

module.exports = IntentHandler;