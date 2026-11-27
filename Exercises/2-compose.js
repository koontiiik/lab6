'use strict';

const compose = (...fns) => {
  const handlers = [];
  const composed = (x) => {
    let res = x;
    try {
      for (let i = fns.length - 1; i >= 0; i--) {
        res = fns[i](res);
      }
    } catch (error) {
      for (const handler of handlers) handler(error);
      return undefined;
    }
    return res;
  };
  composed.on = (name, handler) => {
    if (name === 'error') handlers.push(handler);
  };
  return composed;
};

module.exports = { compose };
