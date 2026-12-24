import test from "node:test";
import assert from "node:assert/strict";
import { escapeText, formatOf, shutter } from "../exif-utils.js";

test("formatOf recognises supported image MIME types and extensions", () => {
  assert.equal(formatOf({name:"photo.JPG",type:""}),"JPEG");
  assert.equal(formatOf({name:"photo.png",type:""}),"PNG");
  assert.equal(formatOf({name:"photo.heic",type:""}),"HEIC");
  assert.equal(formatOf({name:"photo.heif",type:"image/heif"}),"HEIC");
  assert.equal(formatOf({name:"photo.bin",type:"image/jpeg"}),"JPEG");
  assert.equal(formatOf({name:"notes.txt",type:"text/plain"}),"");
  assert.equal(formatOf(null),"");
});
test("shutter parses fractions and decimal seconds", () => {
  assert.deepEqual(shutter("1/250"),[1,250]);
  assert.deepEqual(shutter("0.004"),[400,100000]);
  assert.deepEqual(shutter(" 1/60 "),[1,60]);
});
test("shutter rejects invalid, zero and negative values", () => {
  for (const value of ["","0","-1","1/0","a/b","1/2/3"]) assert.throws(()=>shutter(value),/Use shutter format/);
});
test("escapeText encodes HTML-sensitive characters", () => {
  assert.equal(escapeText("<img src=\"x\" onerror='x'>&"),"&lt;img src=&quot;x&quot; onerror=&#39;x&#39;&gt;&amp;");
});

import { filterSupportedFiles } from "../exif-utils.js";
test("filterSupportedFiles keeps supported files and skips other types", () => {
  const files = [
    {name:"one.jpg",type:"image/jpeg"},
    {name:"two.heic",type:""},
    {name:"notes.pdf",type:"application/pdf"}
  ];
  assert.deepEqual(filterSupportedFiles(files).map(file=>file.name),["one.jpg","two.heic"]);
  assert.deepEqual(filterSupportedFiles(null),[]);
});
