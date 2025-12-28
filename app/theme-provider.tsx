'use client';

import { ThemeProvider as MUIThemeProvider, createTheme } from '@mui/material/styles';
import { CssBaseline } from '@mui/material';
import { ReactNode } from 'react';
import EmotionCacheProvider from './emotion-cache';

const theme = createTheme({
  cssVariables: {
    colorSchemeSelector: 'class',
  },
  // Cấu hình để Material UI không xung đột với Tailwind
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          // Đảm bảo Material UI không override Tailwind
          '& .MuiButton-root': {
            textTransform: 'none', // Tùy chọn: giữ nguyên text
          },
        },
      },
    },
  },
});

interface ThemeProviderProps {
  children: ReactNode;
}

export default function ThemeProvider({ children }: ThemeProviderProps) {
  return (
    <EmotionCacheProvider>
      <MUIThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </MUIThemeProvider>
    </EmotionCacheProvider>
  );
}

