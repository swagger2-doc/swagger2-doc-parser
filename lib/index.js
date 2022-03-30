#!/usr/bin/env node

var program = require('commander');
var package = require('../package.json')
var { getApiDoc } = require('./api-get');
var { genApiCode } = require('./api-gen');
var projectName = package.name

var fetchCommand = program
  .createCommand('fetch')
  .arguments('<url>')
  .option('-d, --doc <doc>', 'output api doc json file', './api-doc.json')
  .description(`fetch api docs from swagger ui, eg: ${projectName} fetch http://localhost:8083/v1/v2/api-docs`)
  .action((args, options, command) => {
    var url = command.args[0];

    getApiDoc(url, options.doc);
  })

var genCommand = program
  .createCommand('gen')
  .description(`gen dart code from api docs, eg: ${projectName} gen -c ./config.js -o ./lib/controllers`)
  .option('-c, --config <config>', 'javascript config file')
  .option('-o, --output <output>', 'output dir to gen code', './lib/controllers')
  .option('-d, --doc <doc>', 'api doc json file', './api-doc.json')
  .option('-h, --host <host>', 'api host', '')
  .action((options) => {
    genApiCode(options)
  })


program
  .version(package.version)
  .addCommand(fetchCommand)
  .addCommand(genCommand)
  .parse(process.argv);