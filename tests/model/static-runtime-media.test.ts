import assert from 'node:assert/strict';
import {test} from 'node:test';
import {cropBoundsError,type CropBounds} from '../../templates/angular/media-model.ts';
test('a crop needs finite ordered coordinates within the image, regardless of extra metadata',()=>{
 const valid={x1:0,y1:0,x2:50,y2:50,note:'not a style',extra:NaN};
 assert.equal(cropBoundsError(valid,100,100),null);
 for(const value of [null,{x1:0,y1:0,x2:50},...['50',NaN,Infinity,0,101].map(x2=>({...valid,x2})),{...valid,x1:-1}]){
  assert.equal(cropBoundsError(value as CropBounds,100,100,null,(...args)=>args[0]),'uiFoundation.imageCropper.chooseACropAreaInsideTheImageWith');
 }
});
