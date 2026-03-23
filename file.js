import fs from 'fs';

fs.readFile('./.file.txt', (err, data) => {
  if (err) {
    console.log(err);
    return;
  }
  console.log(data.toString());
});