import { Box, Flex, Typography } from '@strapi/design-system';
import styled from 'styled-components';
import getMethodColor from './getMethodColor';

const MethodBox = styled(Box)`
  margin: -1px;
  border-radius: ${({ theme }) => theme.spaces[1]} 0 0 ${({ theme }) => theme.spaces[1]};
`;

interface BoundRouteProps {
  method: string;
  path: string;
}

function BoundRoute({ method, path }: BoundRouteProps) {
  const colors = getMethodColor(method);

  return (
    <Flex hasRadius background="neutral0" borderColor="neutral200" gap={0}>
      <MethodBox background={colors.background} borderColor={colors.border} padding={2}>
        <Typography fontWeight="bold" textColor={colors.text}>
          {method}
        </Typography>
      </MethodBox>
      <Box paddingLeft={2} paddingRight={2}>
        <Typography>{path}</Typography>
      </Box>
    </Flex>
  );
}

export default BoundRoute;
