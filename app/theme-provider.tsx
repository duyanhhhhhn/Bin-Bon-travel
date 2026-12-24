'use client';

import { ThemeProvider as MUIThemeProvider, createTheme } from '@mui/material/styles';
import { CssBaseline } from '@mui/material';
import { ReactNode } from 'react';
import EmotionCacheProvider from './emotion-cache';

const theme = createTheme({
  cssVariables: {
    colorSchemeSelector: 'class',
  },
  palette: {
    primary: {
      main: '#D83875',
      light: '#F388AA',
      dark: '#A7245B',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#761645',
      light: '#B72A63',
      dark: '#570F33',
      contrastText: '#FFFFFF',
    },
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

