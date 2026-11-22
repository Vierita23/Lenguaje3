'use strict';

const fs = require('fs');
const path = require('path');

// The fsevents native addon did not compile. Chokidar still tries to call it
// and the dev server exits. Force the polling watcher instead.
const handlers = [
  'node_modules/chokidar/lib/fsevents-handler.js',
  'node_modules/watchpack/node_modules/chokidar/lib/fsevents-handler.js'
];
handlers.forEach(function (relativePath) {
  const file = path.join(__dirname, relativePath);
  if (!fs.existsSync(file)) return;
  const source = fs.readFileSync(file, 'utf8');
  const patched = source.replace(
    'const canUse = () => fsevents && FSEventsWatchers.size < 128;',
    'const canUse = () => false;'
  );
  if (patched !== source) fs.writeFileSync(file, patched);
});

// Node 24 removed process.binding('http_parser'). The old webpack-dev-server
// loads that binding through spdy even for a normal HTTP server.
const original = process.binding.bind(process);
const methods = [
  'DELETE', 'GET', 'HEAD', 'POST', 'PUT', 'CONNECT', 'OPTIONS', 'TRACE',
  'COPY', 'LOCK', 'MKCOL', 'MOVE', 'PROPFIND', 'PROPPATCH', 'SEARCH',
  'UNLOCK', 'BIND', 'REBIND', 'UNBIND', 'ACL', 'REPORT', 'MKACTIVITY',
  'CHECKOUT', 'MERGE', 'M-SEARCH', 'NOTIFY', 'SUBSCRIBE', 'UNSUBSCRIBE',
  'PATCH', 'PURGE', 'MKCALENDAR', 'LINK', 'UNLINK'
];

process.binding = function binding(name) {
  if (name === 'http_parser') {
    function HTTPParser() {}
    HTTPParser.methods = methods;
    HTTPParser.REQUEST = 1;
    HTTPParser.RESPONSE = 2;
    HTTPParser.kOnHeaders = 0;
    HTTPParser.kOnHeadersComplete = 1;
    HTTPParser.kOnBody = 2;
    HTTPParser.kOnMessageComplete = 3;
    return { HTTPParser: HTTPParser, methods: methods };
  }
  return original(name);
};
