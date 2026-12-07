// The generated module embeds the encoder. Consumers need no ambient npm types.
declare const qr: {
  toCanvas(canvas: HTMLCanvasElement, value: string, options: {
    width: number;
    margin: number;
    errorCorrectionLevel: 'L' | 'M' | 'Q' | 'H';
  }): Promise<void>;
};
export default qr;
