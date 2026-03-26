// Import the necessary modules here.

const path = require("path");
function getAbsolutePath(filePath) {
  return path.resolve(__dirname, filePath); // == filepath=src/file.text
}

module.exports = { getAbsolutePath };

