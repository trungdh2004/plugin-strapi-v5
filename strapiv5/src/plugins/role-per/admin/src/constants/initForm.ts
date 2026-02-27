import * as yup from 'yup';

export const initForm = {
  roles: [] as (string | number)[],
  permissions: [] as string[],
};

export const createRoleSchema = yup.object().shape({
  permissions: yup
    .array()
    .min(1, 'Required select at least 1 permission')
    .required('Required select at least 1 permission'),
  roles: yup
    .array()
    .min(1, 'Required select at least 1 role')
    .required('Required select at least 1 role'),
});
