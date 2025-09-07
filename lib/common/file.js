'use strict';

const _ = require('lodash');
const fs = require('fs-extra');
const glob = require('glob');
const path = require('path');

const minify = require('../common/minify.js');




function copy(srcPath, destPath) {
  return _.partial(fs.copy, srcPath, destPath);
}


function globTemplate(pattern) {
  return _.transform(glob.sync(pattern), (result, filePath) => {
    const key = path.basename(filePath, path.extname(filePath));
    result[key] = _.template(fs.readFileSync(filePath, 'utf8'));
  }, {});
}


function min(srcPath, destPath) {
  return _.partial(minify, srcPath, destPath);
}


function write(destPath, data) {
  return _.partial(fs.writeFile, destPath, data);
}



module.exports = {
  copy,
  globTemplate,
  min,
  write
};
