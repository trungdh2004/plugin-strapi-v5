import get from 'lodash/get';

export const getFieldError = (errors: any, name: string, label: string) => {
  const msg = get(errors, name, null);

  if (typeof msg === 'string') {
    return msg.replace(name, label);
  }

  return msg;
};

export default getFieldError;
