
const loggerMiddleware = (store) => (next) => (action) => {
  console.log('Dispatched action:', action.type);

  const result = next(action);

  console.log('Updated Redux state:', store.getState());

  return result;
};

export default loggerMiddleware;
