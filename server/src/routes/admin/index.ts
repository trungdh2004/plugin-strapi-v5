import category from './category';
import categoryItem from './category-item';

export default {
  type: 'admin',
  routes: [...category, ...categoryItem],
};
