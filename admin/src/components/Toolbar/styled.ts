import styled from 'styled-components';

export const StyledIconButtonGroup = styled.div`
  display: flex;
  align-items: center;
  background: ${({ theme }) => theme.colors.neutral0};
  border: 1px solid ${({ theme }) => theme.colors.neutral200};
  border-radius: 8px;
  box-shadow: 0 1px 4px rgba(33, 33, 52, 0.08);
  overflow: hidden;
  flex-shrink: 0;

  button {
    border-left: 1px solid ${({ theme }) => theme.colors.neutral150};
    border-radius: 0;
    padding: 6px;
    transition: all 0.15s ease;

    &:first-child {
      border-left: 0;
      border-top-left-radius: 8px;
      border-bottom-left-radius: 8px;
    }

    &:last-child {
      border-top-right-radius: 8px;
      border-bottom-right-radius: 8px;
    }

    svg {
      width: 14px;
      height: 14px;

      path {
        fill: ${({ theme }) => theme.colors.neutral500} !important;
        transition: fill 0.15s ease;
      }
    }

    &:hover {
      background-color: ${({ theme }) => theme.colors.primary100};

      svg path {
        fill: ${({ theme }) => theme.colors.primary600} !important;
      }
    }

    &:active {
      background-color: ${({ theme }) => theme.colors.primary200};
    }
  }
`;
