// The generated adapter and the optional encoder share this interface.
declare const qr: {
  toCanvas(canvas: HTMLCanvasElement, value: string, options: {
    width: number;
    margin: number;
    errorCorrectionLevel: 'L' | 'M' | 'Q' | 'H';
  }): Promise<void>;
};
export default qr;
