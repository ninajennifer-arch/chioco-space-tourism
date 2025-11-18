export interface Theme {
  colors: {
    primary: string;
    secondary: string;
    accent: string;
  };
  breakpoints: {
    mobile: string;
    tablet: string;
    desktop: string;
  };
}

export const theme: Theme = {
  colors: {
    primary: '#0B0D17',
    secondary: '#D0D6F9', 
    accent: '#FFFFFF'
  },
  breakpoints: {
    mobile: '768px',
    tablet: '1024px',
    desktop: '1200px'
  }
};