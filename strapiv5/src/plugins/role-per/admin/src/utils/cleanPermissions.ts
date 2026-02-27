import isEmpty from 'lodash/isEmpty';

type PermissionsInput = Record<
  string,
  {
    controllers: Record<string, Record<string, any>>;
  }
>;

const cleanPermissions = (permissions: PermissionsInput) =>
  Object.keys(permissions).reduce<PermissionsInput>((acc, current) => {
    const currentPermission = permissions[current].controllers;
    const cleanedControllers = Object.keys(currentPermission).reduce<Record<string, any>>(
      (acc2, curr) => {
        if (isEmpty(currentPermission[curr])) {
          return acc2;
        }
        acc2[curr] = currentPermission[curr];
        return acc2;
      },
      {}
    );
    if (isEmpty(cleanedControllers)) {
      return acc;
    }
    acc[current] = { controllers: cleanedControllers };
    return acc;
  }, {});

export default cleanPermissions;
