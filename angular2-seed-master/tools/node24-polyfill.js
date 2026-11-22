'use strict';

// webpack-dev-server 2 still calls Node internals removed in Node 12+.
// This restores just enough for the dev server to boot on Node 24.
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
