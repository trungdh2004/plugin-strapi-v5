import { useState } from 'react';
import {
  Accordion,
  Box,
  Checkbox,
  Flex,
  IconButton,
  Typography,
  Badge,
} from '@strapi/design-system';
import { Pencil, Trash } from '@strapi/icons';

interface ActionItemProps {
  name: string;
  actions: any[];
  is_owner: boolean;
  index: number;
  isActive: boolean;
  isEditDisabled: boolean;
  onEdit: () => void;
  onDelete: () => void;
  onOwner: (checked: boolean) => void;
}

const ActionItem = ({
  name,
  actions,
  is_owner,
  index,
  isActive,
  isEditDisabled,
  onEdit,
  onDelete,
  onOwner,
}: ActionItemProps) => {
  const [expanded, setExpanded] = useState<string>('');
  const itemValue = `action-${index}`;

  return (
    <Box
      style={{
        width: '100%',
        borderRadius: '10px',
        border: `1px solid ${isActive ? 'var(--strapi-primary-200, #d9d8ff)' : 'var(--strapi-neutral-150, #eaeaef)'}`,
        background: isActive
          ? 'var(--strapi-primary-100, #f0f0ff)'
          : 'var(--strapi-neutral-0, #fff)',
        overflow: 'hidden',
        transition: 'all 0.15s ease',
      }}
    >
      <Accordion.Root
        value={expanded}
        onValueChange={(val: string) => setExpanded(val === expanded ? '' : val)}
      >
        <Accordion.Item value={itemValue}>
          <Accordion.Header>
            <Accordion.Trigger>
              <Flex gap={3} alignItems="center" style={{ flex: 1 }}>
                <Box
                  background={isActive ? 'primary200' : 'neutral200'}
                  hasRadius
                  padding={1}
                  paddingLeft={2}
                  paddingRight={2}
                  style={{
                    borderRadius: '6px',
                    minWidth: '28px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Typography
                    variant="pi"
                    fontWeight="bold"
                    textColor={isActive ? 'primary700' : 'neutral600'}
                  >
                    #{index + 1}
                  </Typography>
                </Box>
                <Box>
                  <Flex gap={2} alignItems="center">
                    <Typography variant="omega" fontWeight="bold" textColor="neutral800">
                      {name || 'Untitled'}
                    </Typography>
                    {is_owner && (
                      <Badge size="S" textColor="warning600" backgroundColor="warning100">
                        Owner
                      </Badge>
                    )}
                  </Flex>
                  <Typography variant="pi" textColor="neutral500">
                    {actions?.length ?? 0} permission{(actions?.length ?? 0) !== 1 ? 's' : ''}
                  </Typography>
                </Box>
              </Flex>
            </Accordion.Trigger>
            <Accordion.Actions>
              <Checkbox
                checked={is_owner}
                onCheckedChange={(checked: boolean) => {
                  onOwner(checked);
                }}
              >
                <Typography variant="pi" textColor="neutral600">
                  Owner
                </Typography>
              </Checkbox>
              <IconButton
                variant="ghost"
                onClick={(e: React.MouseEvent) => {
                  e.stopPropagation();
                  onEdit();
                }}
                label="Edit"
                disabled={isEditDisabled}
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
                disabled={isEditDisabled}
              >
                <Trash />
              </IconButton>
            </Accordion.Actions>
          </Accordion.Header>
          <Accordion.Content>
            <Box padding={4}>
              <Box
                background="neutral100"
                padding={4}
                hasRadius
                style={{
                  fontFamily: 'monospace',
                  fontSize: '12px',
                  whiteSpace: 'pre-wrap',
                  wordBreak: 'break-all',
                  maxHeight: '300px',
                  overflow: 'auto',
                  borderRadius: '8px',
                  border: '1px solid var(--strapi-neutral-200, #dcdce4)',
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

export default ActionItem;
