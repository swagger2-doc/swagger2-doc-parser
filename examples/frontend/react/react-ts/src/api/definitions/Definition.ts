
export abstract class Definition {
  initWithObject?(fields: any) {
    Object.keys(fields).forEach(key=> { this[key] = fields[key]; });
  }
  toObject?() {
    var obj = {};
    Object.keys(this).forEach(key=> { obj[key] = this[key]; });
    return obj;
  }
}
