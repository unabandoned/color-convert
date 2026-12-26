import {expectTypeOf} from 'expect-type';
import convert = require('../index.cjs');

expectTypeOf(convert.rgb.hsl(0, 0, 0)).toEqualTypeOf<convert.HSL>();
expectTypeOf(convert.keyword.rgb('blue')).toEqualTypeOf<convert.RGB>();
