import styled from 'styled-components';

export const Wrapper = styled.div<{ level: number; activeLevel?: number | null }>`
  ${({ level }) => {
    if (level) {
      return `margin-left: 1.75rem;`;
    }
  }}

  position: relative;
  z-index: 1;

  > div {
    position: relative;
    z-index: 2;
  }

  &::before {
    width: 3px;
    background: ${({ theme, level, activeLevel }) =>
      level === activeLevel
        ? theme.colors.primary500
        : `linear-gradient(180deg, ${theme.colors.primary200} 0%, ${theme.colors.primary100} 100%)`};
    background: ${({ theme, level, activeLevel }) =>
      level === activeLevel ? theme.colors.primary500 : theme.colors.primary200};
    border-radius: 4px;
    content: '';
    position: absolute;
    top: 0;
    left: ${({ level }) => (level ? '0.5rem' : '0.75rem')};
    bottom: 0;
    z-index: 1;
    transition: background 0.2s ease;
  }
`;
