import { theme } from '@actual-app/components/theme';
import { css, keyframes } from '@emotion/css';

export const overlayEnter = keyframes({
  from: { opacity: 0 },
});

export const dialogEnter = keyframes({
  from: {
    opacity: 0,
    transform: 'translateX(-50%) translateY(-10px) scale(0.98)',
  },
});

const pageEnter = keyframes({
  from: { opacity: 0, transform: 'translateX(8px)' },
});

export const pageEnterClassName = css({
  '@media (prefers-reduced-motion: no-preference)': {
    animation: `${pageEnter} 0.14s ease`,
  },
});

export const paletteGroupClassName = css({
  '& [cmdk-group-heading]': {
    padding: '9px 10px 4px',
    fontSize: 10.5,
    fontWeight: 700,
    letterSpacing: 0.7,
    textTransform: 'uppercase',
    color: theme.pageTextSubdued,
  },
});

export const paletteItemClassName = css({
  display: 'flex',
  alignItems: 'flex-start',
  gap: 10,
  padding: '7px 10px',
  margin: 0,
  borderRadius: 8,
  fontSize: 13.5,
  cursor: 'pointer',
  '& > svg': {
    flexShrink: 0,
    color: theme.pageTextSubdued,
  },
  // Selection follows keyboard and pointer (cmdk selects on pointer move),
  // so no separate :hover style to fight it.
  "&[data-selected='true']": {
    backgroundColor: `color-mix(in srgb, ${theme.buttonPrimaryBackground} 15%, transparent)`,
  },
  "&[data-selected='true'] > svg": {
    color: theme.pageText,
  },
});

export const actionHeaderClassName = css({
  display: 'flex',
  flexDirection: 'row',
  flexWrap: 'nowrap',
  alignItems: 'center',
  gap: 10,
  width: '100%',
  height: 48,
  minHeight: 44,
  maxHeight: 52,
  boxSizing: 'border-box',
  padding: '6px 12px',
  borderBottom: `1px solid ${theme.tableBorder}`,
});

export const actionHeaderIconClassName = css({
  display: 'flex',
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'center',
  flexShrink: 0,
  width: 24,
  height: 24,
  borderRadius: 7,
  backgroundColor: theme.pillBackground,
  color: theme.pageTextSubdued,
  overflow: 'hidden',
  '& > svg, & img, & > *': {
    display: 'block',
    flexShrink: 0,
    width: 18,
    height: 18,
    maxWidth: 18,
    maxHeight: 18,
  },
});

export const actionSearchClassName = css({
  flexShrink: 0,
  boxSizing: 'border-box',
  width: '100%',
  height: 42,
  padding: '0 12px',
  border: 0,
  outline: 0,
  backgroundColor: 'transparent',
  color: theme.pageText,
  caretColor: theme.pageText,
  fontSize: 16,
  appearance: 'none',
  '&::placeholder': {
    color: theme.pageTextSubdued,
    opacity: 1,
  },
  '&:focus': {
    backgroundColor: 'transparent',
    border: 0,
    outline: 0,
    boxShadow: 'none',
  },
});

export const actionItemClassName = css({
  display: 'flex',
  alignItems: 'flex-start',
  gap: 10,
  margin: 0,
  borderRadius: 8,
  fontSize: 13.5,
  cursor: 'pointer',
  '& > svg': {
    flexShrink: 0,
    color: theme.pageTextSubdued,
  },
  '&[data-selected=true] > div:first-child': {
    color: theme.pageText,
  },
  "&[data-selected='true']": {
    backgroundColor: `color-mix(in srgb, ${theme.buttonPrimaryBackground} 15%, transparent)`,
  },
  "&[data-selected='true'] > svg": {
    color: theme.pageText,
  },
  padding: '8px 10px',
  '&[data-disabled=true]': { opacity: 0.5, cursor: 'default' },
});

export const actionRowIconClassName = css({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  flex: '0 0 20px',
  width: 20,
  height: 20,
  overflow: 'hidden',
  color: theme.pageTextSubdued,
  '& > svg, & img, & > *': {
    display: 'block',
    flexShrink: 0,
    width: 18,
    height: 18,
    maxWidth: 18,
    maxHeight: 18,
  },
});

export const destructiveActionClassName = css({
  color: theme.errorText,
  '& > svg': { color: theme.errorText },
  "&[data-selected='true']": {
    backgroundColor:
      // Destructive selection is a translucent tint of its foreground.
      // oxlint-disable-next-line actual/theme-token-roles
      `color-mix(in srgb, ${theme.errorText} 10%, transparent)`,
  },
});

export const actionFooterClassName = css({
  display: 'flex',
  flexDirection: 'row',
  alignItems: 'center',
  flexWrap: 'nowrap',
  whiteSpace: 'nowrap',
  overflow: 'hidden',
  boxSizing: 'border-box',
  minWidth: 0,
  lineHeight: '16px',
  gap: 16,
  minHeight: 36,
  padding: '7px 12px',
  borderTop: `1px solid ${theme.tableBorder}`,
  '& > *': {
    flex: '0 0 auto',
  },
});
