import * as yup from 'yup';
import { getTrad } from '../../utils';

const formSchema = yup.object().shape({
  title: yup.string().required(getTrad('ui.error.required')),
  slug: yup.string().required(getTrad('ui.error.required')),
  items: yup.array().of(
    yup.object().shape({
      title: yup.string().required(getTrad('ui.error.required')),
      url: yup.string().nullable(),
    })
  ),
});

export default formSchema;
