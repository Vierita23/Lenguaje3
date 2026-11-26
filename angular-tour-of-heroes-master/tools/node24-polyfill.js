'use strict';

// El servidor de Angular 6 usa módulos internos que Node 24 ya no trae.
var HTTPParser = require('http-parser-js').HTTPParser;
var originalBinding = process.binding.bind(process);

process.binding = function (name) {
  if (name === 'http_parser') {
    return {
      HTTPParser: HTTPParser,
      methods: HTTPParser.methods
    };
  }

  if (name === 'uv') {
    return {
      UV_EOF: -4095,
      UV_ECONNRESET: -4077
    };
  }

  if (name === 'natives') {
    return {};
  }

  if (name === 'tty_wrap') {
    return {
      guessHandleType: function () {
        return 'UNKNOWN';
      },
      isTTY: function () {
        return false;
      }
    };
  }

  return originalBinding(name);
};
