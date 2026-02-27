import { useState } from 'react';
import { Accordion, Box, Checkbox, Flex, IconButton, Typography } from '@strapi/design-system';
import { Pencil, Trash } from '@strapi/icons';
import { usePermissionsContext } from '../../contexts/PermissionsProvider';

interface BoxItemProps {
  name: string;
  actions: any[];
  is_owner: boolean;
  documentId?: string;
  index: number;
  onDelete: () => void;
  onOwner: (checked: boolean) => void;
}

const BoxItem = ({ name, actions, is_owner, onDelete, onOwner, index, ...rest }: BoxItemProps) => {
  const { onSelected, selected } = usePermissionsContext();
  const [expandedValue, setExpandedValue] = useState<string>('');

  return (
    <Box marginBottom={3}>
      <Accordion.Root
        value={expandedValue}
        onValueChange={(val: string) => setExpandedValue(val === expandedValue ? '' : val)}
      >
        <Accordion.Item value={`item-${index}`}>
          <Accordion.Header>
            <Accordion.Trigger>
              <Flex justifyContent="space-between" width="100%">
                <Typography fontWeight="bold">
                  {name} ({actions?.length ?? 0})
                </Typography>
              </Flex>
            </Accordion.Trigger>
            <Accordion.Actions>
              <Checkbox checked={is_owner} onCheckedChange={(checked: boolean) => onOwner(checked)}>
                Owner
              </Checkbox>
              <IconButton
                variant="ghost"
                onClick={(e: React.MouseEvent) => {
                  e.stopPropagation();
                  onSelected({
                    ...rest,
                    name,
                    actions,
                    is_owner,
                    index,
                    isSelect: true,
                  });
                }}
                label="Edit"
              >
                <Pencil />
              </IconButton>
              <IconButton
                variant="ghost"
                onClick={(e: React.MouseEvent) => {
                  e.stopPropagation();
                  onDelete();
                }}
                label="Delete"
                disabled={!!selected?.isSelect}
              >
                <Trash />
              </IconButton>
            </Accordion.Actions>
          </Accordion.Header>
          <Accordion.Content>
            <Box padding={3}>
              <Box
                background="neutral100"
                padding={4}
                hasRadius
                style={{
                  fontFamily: 'monospace',
                  fontSize: '12px',
                  whiteSpace: 'pre-wrap',
                  maxHeight: '300px',
                  overflow: 'auto',
                }}
              >
                {JSON.stringify(actions, null, 2)}
              </Box>
            </Box>
          </Accordion.Content>
        </Accordion.Item>
      </Accordion.Root>
    </Box>
  );
};

export default BoxItem;
