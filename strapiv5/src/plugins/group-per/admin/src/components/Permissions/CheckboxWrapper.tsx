import { Box } from '@strapi/design-system';
import styled, { css } from 'styled-components';

const activeCheckboxWrapperStyles = css`
  background: ${(props) => props.theme.colors.primary100};
  svg {
    opacity: 1;
  }
`;

const CheckboxWrapper = styled(Box)`
  display: flex;
  justify-content: space-between;
  align-items: center;

  svg {
    opacity: 0;
    path {
      fill: ${(props) => props.theme.colors.primary600};
    }
  }

  &:hover {
    ${activeCheckboxWrapperStyles}
  }
`;

export default CheckboxWrapper;
