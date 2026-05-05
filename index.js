require('dotenv').config({
  path: process.env.NODE_ENV === 'production' ? '.env.production' : '.env',
});

console.log('aaa', process.env.aaa);
console.log('bbb', process.env.bbb);