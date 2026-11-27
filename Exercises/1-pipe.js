'use strict';

const pipe = (...fns) => {
  for (const fn of fns) {
    if (typeof fn !== 'function') {
      throw new Error('All pipe arguments should be functions');
    }
  }
  return (x) => fns.reduce((acc, fn) => fn(acc), x);
};

module.exports = { pipe };
