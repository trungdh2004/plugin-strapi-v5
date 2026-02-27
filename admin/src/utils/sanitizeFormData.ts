import get from 'lodash/get';
import { TIME_HHMM_REGEX } from '../constants';

export const sanitizeFormData = (data: any, prevData: any, layout: any[], isCloning: boolean) => {
  const fieldTypes = layout.reduce((acc, field) => {
    if (!field?.input) {
      return acc;
    }

    return {
      ...acc,
      [field.input.name]: field.input.type,
    };
  }, {});

  const sanitizedData = Object.entries(data).reduce((acc, [key, value]: [string, any]) => {
    const type = fieldTypes[key];

    if (!type) {
      return acc;
    }

    let sanitizedValue;

    switch (type) {
      case 'bool':
        sanitizedValue = value === null ? null : !!value;
        break;

      case 'date':
      case 'datetime':
        sanitizedValue = value ? new Date(value) : null;
        break;

      case 'media':
        sanitizedValue = value?.documentId ?? value?.id ?? null;
        break;

      case 'number':
        sanitizedValue = value !== null ? Number(value) : null;
        break;

      case 'relation':
        const prevValue = get(prevData, key) ?? [];
        let connect: any[] = [];
        let disconnect: any[] = [];

        // Always connect relations when cloning.
        if (isCloning && value?.length) {
          connect = value.map((r: any) => ({ documentId: r.documentId ?? r.id }));
        }

        // Maybe connect relations.
        if (!isCloning && value?.length) {
          connect = value
            .filter((relation: any) => {
              const relDocId = relation.documentId ?? relation.id;
              const match = prevValue.find(
                (_relation: any) => (_relation.documentId ?? _relation.id) === relDocId
              );

              // Add if not found in previous data.
              return !match;
            })
            .map((r: any) => ({ documentId: r.documentId ?? r.id }));
        }

        // Maybe disconnect relations.
        if (!isCloning && prevValue?.length) {
          disconnect = prevValue
            .filter((relation: any) => {
              const relDocId = relation.documentId ?? relation.id;
              const match = value.find(
                (_relation: any) => (_relation.documentId ?? _relation.id) === relDocId
              );

              // Add if found in previous data, but not in next data.
              return !match;
            })
            .map((r: any) => ({ documentId: r.documentId ?? r.id }));
        }

        sanitizedValue = { connect, disconnect };
        break;

      case 'string':
      case 'text':
      case 'textarea':
        sanitizedValue = typeof value === 'string' ? value.trim() : value;
        break;

      case 'time':
        sanitizedValue =
          typeof value === 'string' && value.match(TIME_HHMM_REGEX) ? `${value}:00.000` : value;
        break;

      default:
        sanitizedValue = value;
        break;
    }

    return {
      ...acc,
      [key]: sanitizedValue,
    };
  }, data);

  return sanitizedData;
};

export default sanitizeFormData;
