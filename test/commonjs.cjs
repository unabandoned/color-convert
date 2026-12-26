'use strict';

const assert = require('node:assert');
const {it} = require('node:test');
const convert = require('@unabandoned/color-convert');

it('require() returns the converter itself', async () => {
	assert.deepEqual(convert.rgb.hsl(140, 200, 100), [96, 48, 59]);
	assert.equal(convert.rgb.ansi16(255, 0, 0), 91);
	assert.equal(convert.default, undefined);
	assert.equal((await import('@unabandoned/color-convert')).default, convert);
});
