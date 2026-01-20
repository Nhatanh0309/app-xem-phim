const fs = require('fs');
const path = require('path');

// Đường dẫn đến file JSON chứa danh sách phim
const DATA_PATH = path.join(__dirname, 'movieList.json');

const Movies = {
  all: function () {
    return JSON.parse(fs.readFileSync(DATA_PATH, 'utf8'));
  },
};

module.exports = Movies;
