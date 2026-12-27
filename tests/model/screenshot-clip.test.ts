import assert from 'node:assert/strict';
import {test} from 'node:test';
import {enclosingScreenshotClip} from '../ui/screenshot-clip.ts';

test('screenshot clips enclose both edges and tolerate only floating-point noise',()=>{
 assert.deepEqual(enclosingScreenshotClip({x:12,y:300.5,width:200,height:200}),{x:12,y:300,width:200,height:201});
 assert.deepEqual(enclosingScreenshotClip({x:12,y:300,width:200,height:200}),{x:12,y:300,width:200,height:200});
 assert.deepEqual(enclosingScreenshotClip({x:12.5,y:300,width:200,height:200.25}),{x:12,y:300,width:201,height:201});
 assert.deepEqual(enclosingScreenshotClip({x:12-.0001,y:300+.0001,width:200,height:200}),{x:12,y:300,width:200,height:200});
});
