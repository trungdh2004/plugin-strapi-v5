import get from 'lodash/get';

/**
 * Transform Strapi v5 API response.
 * In v5, the response is flat (no `attributes` wrapper).
 * Items are a flat array with `parent: { documentId }` references.
 */
export const transformResponse = (res: any) => {
  // v5 REST responses may be wrapped in `data` or be flat
  const data = get(res, 'data', res);

  const transform = (item: any) => {
    if (!item) return item;
    // Handle legacy v4 `attributes` wrapper (just in case)
    if (item.attributes) {
      return {
        id: item.id,
        documentId: item.documentId,
        ...item.attributes,
      };
    }
    return item;
  };

  if (Array.isArray(data)) {
    return data.map(transform);
  }

  const result = transform(data);

  // Ensure items array exists and items are properly transformed
  if (result?.items && Array.isArray(result.items)) {
    result.items = result.items.map(transform);
  }

  return result;
};

export default transformResponse;
