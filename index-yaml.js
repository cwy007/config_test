const yaml = require('js-yaml');
const fs = require('fs');

try {
  const config = yaml.load(fs.readFileSync('./config.yaml', 'utf8'));
  console.log(config);
} catch (e) {
  console.log(e);
}

// ➜
// config - test git: (main)✗ node index - yaml.js {
//   application: {
//     host: 'localhost',
//     port: 8080
//   },
//   db: {
//     mysql: {
//       url: 'localhost',
//       port: 3306,
//       database: 'aaa',
//       password: 'guang'
//     }
//   }
// }