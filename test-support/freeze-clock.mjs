const NativeDate = Date;
const fixedTime = NativeDate.parse(process.env.API_TEST_NOW || '');
if (!Number.isFinite(fixedTime)) throw new Error('API_TEST_NOW must be a valid date for the frozen-clock test helper.');

globalThis.Date = class extends NativeDate {
  constructor(...args) {
    super(...(args.length ? args : [fixedTime]));
  }

  static now() {
    return fixedTime;
  }
};
