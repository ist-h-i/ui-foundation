import assert from 'node:assert/strict';
import {test} from 'node:test';
import {videoMarkerColorMatches} from '../ui/video-marker-color.ts';

test('video marker conversion allows at most one RGB level at each channel',()=>{
 const green=[0,128,0];
 for(const actual of [green,[1,127,1],[0,129,0]])assert.equal(videoMarkerColorMatches(actual,green),true);
 for(const actual of [[2,128,0],[0,130,0],[0,126,0],[0,128,2],[0,128],[],[NaN,128,0]])assert.equal(videoMarkerColorMatches(actual,green),false);
});
