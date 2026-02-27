export const getFieldName = (name: string) => {
  if (name.indexOf('.') !== -1) {
    return name.split('.').slice(1).join('');
  }

  return name;
};

export default getFieldName;
