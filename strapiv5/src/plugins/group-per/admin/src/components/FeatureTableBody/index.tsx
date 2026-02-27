import { Flex, IconButton, Switch, Tbody, Td, Tr, Typography } from '@strapi/design-system';
import { Pencil, Trash } from '@strapi/icons';
import { useIntl } from 'react-intl';
import { useNavigate } from 'react-router-dom';
import { PLUGIN_ID } from '../../pluginId';

interface FeatureTableBodyProps {
  sortedRoles: any[];
  setRoleToDelete: (id: string) => void;
  onDelete: [boolean, (val: boolean) => void];
  handleUpdateActive: (documentId: string, isActive: boolean) => void;
}

const FeatureTableBody = ({
  sortedRoles,
  setRoleToDelete,
  onDelete,
  handleUpdateActive,
}: FeatureTableBodyProps) => {
  const { formatMessage } = useIntl();
  const navigate = useNavigate();
  const [showConfirmDelete, setShowConfirmDelete] = onDelete;

  const handleClickDelete = (documentId: string) => {
    setRoleToDelete(documentId);
    setShowConfirmDelete(!showConfirmDelete);
  };

  return (
    <Tbody>
      {sortedRoles?.map((role) => (
        <Tr
          key={role.documentId}
          onClick={() => navigate(`/plugins/${PLUGIN_ID}/${role.documentId}`)}
          style={{ cursor: 'pointer' }}
        >
          <Td>
            <Typography>{role.name}</Typography>
          </Td>
          <Td>
            <Typography>{role.description}</Typography>
          </Td>
          <Td>
            <Typography>{role.is_owner ? 'true' : 'false'}</Typography>
          </Td>
          <Td>
            <Typography>
              {formatMessage(
                {
                  id: 'group-per.action-count',
                  defaultMessage:
                    '{number, plural, =0 {# action} one {# action} other {# actions}}',
                },
                { number: role.actions?.length ?? 0 }
              )}
            </Typography>
          </Td>
          <Td>
            <Switch
              label="Active"
              checked={role.is_active}
              onCheckedChange={() => {
                handleUpdateActive(role.documentId, !role.is_active);
              }}
              visibleLabels
            />
          </Td>
          <Td>
            <Flex justifyContent="end" onClick={(e: React.MouseEvent) => e.stopPropagation()}>
              <IconButton
                variant="ghost"
                onClick={() => navigate(`/plugins/${PLUGIN_ID}/${role.documentId}`)}
                label={formatMessage(
                  {
                    id: 'app.component.table.edit',
                    defaultMessage: 'Edit {target}',
                  },
                  { target: role.name }
                )}
              >
                <Pencil />
              </IconButton>
              <IconButton
                variant="ghost"
                onClick={() => handleClickDelete(role.documentId)}
                label={formatMessage(
                  {
                    id: 'global.delete-target',
                    defaultMessage: 'Delete {target}',
                  },
                  { target: role.name }
                )}
              >
                <Trash />
              </IconButton>
            </Flex>
          </Td>
        </Tr>
      ))}
    </Tbody>
  );
};

export default FeatureTableBody;
