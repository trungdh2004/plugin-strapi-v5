import { useMemo } from 'react';
import { Box } from '@strapi/design-system';
import sortBy from 'lodash/sortBy';
import SubCategory from './SubCategory';

interface PermissionRowProps {
  name: string;
  permissions: {
    controllers: Record<string, Record<string, any>>;
  };
}

const PermissionRow = ({ name, permissions }: PermissionRowProps) => {
  const subCategories = useMemo(() => {
    return sortBy(
      Object.entries(permissions.controllers).reduce<any[]>((acc, [type, curr], index) => {
        const currentName = `${name}.controllers.${Object.keys(permissions.controllers)[index]}`;
        const actions = sortBy(
          Object.keys(curr).reduce<any[]>((acc2, current) => {
            return [
              ...acc2,
              {
                ...curr[current],
                label: current,
                name: `${currentName}.${current}`,
                value: `${name}.${type}.${current}`,
              },
            ];
          }, []),
          'label'
        );
        return [
          ...acc,
          {
            actions,
            label: Object.keys(permissions.controllers)[index],
            name: currentName,
          },
        ];
      }, []),
      'label'
    );
  }, [name, permissions]);

  return (
    <Box padding={6}>
      {subCategories.map((subCategory) => (
        <SubCategory key={subCategory.name} subCategory={subCategory} />
      ))}
    </Box>
  );
};

export default PermissionRow;
