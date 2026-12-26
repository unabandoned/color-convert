# Changelog

## [3.3.0](https://github.com/unabandoned/color-convert/compare/color-convert-v3.2.0...color-convert-v3.3.0) (2026-12-26)


### Features

* load with require() and carry the color names ([#4](https://github.com/unabandoned/color-convert/issues/4)) ([7436b22](https://github.com/unabandoned/color-convert/commit/7436b2267bc84848f57c5607dc66b46d62dd5f55))

## [3.2.0](https://github.com/unabandoned/color-convert/compare/color-convert-v3.1.3...color-convert-v3.2.0) (2026-12-25)


### Features

* adopt color-convert as @unabandoned/color-convert ([#1](https://github.com/unabandoned/color-convert/issues/1)) ([1fafba5](https://github.com/unabandoned/color-convert/commit/1fafba55efe043c56455aef011be915cc4ff5f16))

## 1.0.0 - 2016-01-07

- Removed: unused speed test
- Added: Automatic routing between previously unsupported conversions
([#27](https://github.com/Qix-/color-convert/pull/27))
- Removed: `xxx2xxx()` and `xxx2xxxRaw()` functions
([#27](https://github.com/Qix-/color-convert/pull/27))
- Removed: `convert()` class
([#27](https://github.com/Qix-/color-convert/pull/27))
- Changed: all functions to lookup dictionary
([#27](https://github.com/Qix-/color-convert/pull/27))
- Changed: `ansi` to `ansi256`
([#27](https://github.com/Qix-/color-convert/pull/27))
- Fixed: argument grouping for functions requiring only one argument
([#27](https://github.com/Qix-/color-convert/pull/27))

## 0.6.0 - 2015-07-23

- Added: methods to handle
[ANSI](https://en.wikipedia.org/wiki/ANSI_escape_code#Colors) 16/256 colors:
  - rgb2ansi16
  - rgb2ansi
  - hsl2ansi16
  - hsl2ansi
  - hsv2ansi16
  - hsv2ansi
  - hwb2ansi16
  - hwb2ansi
  - cmyk2ansi16
  - cmyk2ansi
  - keyword2ansi16
  - keyword2ansi
  - ansi162rgb
  - ansi162hsl
  - ansi162hsv
  - ansi162hwb
  - ansi162cmyk
  - ansi162keyword
  - ansi2rgb
  - ansi2hsl
  - ansi2hsv
  - ansi2hwb
  - ansi2cmyk
  - ansi2keyword
([#18](https://github.com/harthur/color-convert/pull/18))

## 0.5.3 - 2015-06-02

- Fixed: hsl2hsv does not return `NaN` anymore when using `[0,0,0]`
([#15](https://github.com/harthur/color-convert/issues/15))

---

Check out commit logs for older releases
