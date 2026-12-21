// Browser-side evaluation for the default (non-forced-colors) native select.
// The shared chevron is a rotated ::after border. Its box has no DOM node.
export function readSelectGeometry(element: Element, direction: 'ltr' | 'rtl') {
  if (!(element instanceof HTMLSelectElement)) throw new TypeError('Expected a native select');
  const wrapper = element.parentElement;
  if (!wrapper?.matches('.ui-select-control')) throw new Error('Missing select wrapper');
  const style = getComputedStyle(element);
  const container = getComputedStyle(wrapper);
  const arrow = getComputedStyle(wrapper, '::after');
  if (container.position !== 'relative' || container.direction !== direction ||
      style.direction !== direction || arrow.direction !== direction) {
    throw new Error(`Expected a positioned select wrapper, indicator and field in ${direction}`);
  }
  if (style.appearance !== 'none' || arrow.position !== 'absolute' || arrow.display === 'none' ||
      arrow.content !== '""' || arrow.visibility !== 'visible' || Number(arrow.opacity) === 0 ||
      !(parseFloat(arrow.borderRightWidth) > 0 && parseFloat(arrow.borderBottomWidth) > 0) ||
      arrow.boxSizing !== 'border-box' || arrow.pointerEvents !== 'none') {
    throw new Error('Expected the visible, non-interactive select indicator');
  }

  // Project all four corners around the CSS transform origin. The wrapper
  // and the native control can have different inline edges.
  const matrix = new DOMMatrixReadOnly(arrow.transform);
  // Individual transforms and margins are not included in the transform matrix.
  if (!matrix.is2D || arrow.translate !== 'none' || arrow.rotate !== 'none' ||
      arrow.scale !== 'none' || parseFloat(arrow.marginInlineEnd) !== 0) {
    throw new Error('Select indicator has an unmeasured transform or inline margin');
  }
  if (!(matrix.a > 0 && matrix.b > 0 && matrix.c < 0 && matrix.d > 0)) {
    throw new Error('Expected the bottom and right borders to point down');
  }
  const [cx, cy] = arrow.transformOrigin.split(' ').map(parseFloat);
  const width = parseFloat(arrow.width), height = parseFloat(arrow.height);
  const xs = [0, width].flatMap(x => [0, height].map(y =>
    cx + matrix.a * (x - cx) + matrix.c * (y - cy) + matrix.e));
  const arrowWidth = Math.max(...xs) - Math.min(...xs);
  const rect = element.getBoundingClientRect(), outer = wrapper.getBoundingClientRect();
  const offset = parseFloat(arrow.insetInlineEnd) + parseFloat(container.borderInlineEndWidth);
  const arrowInset = offset + (direction === 'rtl'
    ? outer.left - rect.left + Math.min(...xs)
    : rect.right - outer.right + width - Math.max(...xs));
  return {height: rect.height, left: rect.left, right: rect.right, arrowInset, arrowWidth,
    padding: parseFloat(style.paddingInlineEnd)};
}
