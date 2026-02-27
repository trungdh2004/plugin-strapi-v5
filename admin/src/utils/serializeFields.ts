export const serializeFields = (name: string, index: number, fields: any[]) => {
  return fields.map((field) => {
    if (!field?.input?.name) {
      return field;
    }

    return {
      ...field,
      input: {
        ...field.input,
        name: `${name}[${index}].${field.input.name}`,
      },
    };
  });
};

export default serializeFields;
