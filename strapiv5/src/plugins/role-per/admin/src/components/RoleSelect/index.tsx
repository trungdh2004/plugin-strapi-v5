import { Box, Field, MultiSelect, MultiSelectOption, Typography } from '@strapi/design-system';
import { useFormikContext } from 'formik';

interface RoleSelectProps {
  data: any[];
  isLoading: boolean;
}

const RoleSelect = ({ data, isLoading }: RoleSelectProps) => {
  const { values, setFieldValue, errors } = useFormikContext<{
    roles: (string | number)[];
  }>();

  return (
    <Field.Root error={(errors as any).roles}>
      <Field.Label>Roles</Field.Label>
      <MultiSelect
        placeholder="Select roles..."
        onClear={() => {
          setFieldValue('roles', []);
        }}
        value={values.roles.map(String)}
        onChange={(newValues: string[]) => setFieldValue('roles', newValues)}
        withTags
        disabled={isLoading}
      >
        {data.map((role) => (
          <MultiSelectOption key={role.id} value={String(role.id)}>
            {role.name}
          </MultiSelectOption>
        ))}
      </MultiSelect>
      <Field.Error />
    </Field.Root>
  );
};

export default RoleSelect;
