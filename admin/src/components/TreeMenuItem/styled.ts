import styled, { css, keyframes } from 'styled-components';

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(-4px); }
  to { opacity: 1; transform: translateY(0); }
`;

export const Wrapper = styled.div<{ isActive?: boolean; hasErrors?: boolean }>`
  margin-bottom: 0.5rem;
  position: relative;
  z-index: 2;
  animation: ${fadeIn} 0.2s ease;

  ${({ isActive, theme }) =>
    isActive &&
    css`
      &::before {
        background: ${theme.colors.primary500};
      }
    `}
`;

export const ItemCard = styled.div<{ isActive?: boolean; hasErrors?: boolean }>`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 16px 10px 20px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
  position: relative;
  overflow: hidden;

  background: ${({ theme, isActive, hasErrors }) =>
    hasErrors
      ? theme.colors.danger100
      : isActive
        ? theme.colors.primary100
        : theme.colors.neutral0};

  border: 1px solid
    ${({ theme, isActive, hasErrors }) =>
      hasErrors
        ? theme.colors.danger200
        : isActive
          ? theme.colors.primary200
          : theme.colors.neutral200};

  box-shadow: ${({ isActive }) =>
    isActive ? '0 2px 8px rgba(79, 70, 229, 0.12)' : '0 1px 3px rgba(33, 33, 52, 0.06)'};

  &::before {
    content: '';
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    width: 4px;
    background: ${({ theme, isActive, hasErrors }) =>
      hasErrors ? theme.colors.danger500 : isActive ? theme.colors.primary600 : 'transparent'};
    border-radius: 4px 0 0 4px;
    transition: background 0.2s ease;
  }

  &:hover {
    border-color: ${({ theme, hasErrors }) =>
      hasErrors ? theme.colors.danger500 : theme.colors.primary200};
    box-shadow: 0 2px 8px rgba(79, 70, 229, 0.1);
    transform: translateY(-1px);

    &::before {
      background: ${({ theme, hasErrors }) =>
        hasErrors ? theme.colors.danger500 : theme.colors.primary500};
    }
  }

  &:active {
    transform: translateY(0);
    box-shadow: 0 1px 3px rgba(33, 33, 52, 0.08);
  }
`;

export const Handle = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2rem;
  height: 2rem;
  cursor: pointer;
  border-radius: 6px;
  transition: background 0.15s ease;

  &:hover {
    background: ${({ theme }) => theme.colors.neutral150};
  }
`;

export const Label = styled.div`
  padding-right: 1rem;
  line-height: 1.4;
  overflow: hidden;
  flex: 1;
  min-width: 0;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  word-break: break-word;
`;
