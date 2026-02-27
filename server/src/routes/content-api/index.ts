import category from './category';
import categoryItem from './category-item';

export default {
  type: 'content-api',
  routes: [...category, ...categoryItem],
};
