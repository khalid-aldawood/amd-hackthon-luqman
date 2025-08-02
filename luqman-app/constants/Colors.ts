/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

 const tintColorLight = '#734194'; // Primary brand color (purple)
 const tintColorDark = '#EADCF8';  // Softer tint for dark mode
 
 export const Colors = {
   light: {
     text: '#1a1a1a',
     background: '#f9f9f9',
     card: '#ffffff',
     tint: tintColorLight,
     icon: '#6c757d',
     tabIconDefault: '#b0b0b0',
     tabIconSelected: tintColorLight,
     border: '#e0e0e0',
     inputBackground: '#f0f0f0',
   },
   dark: {
     text: '#f2f2f2',
     background: '#1c1c1e',
     card: '#2c2c2e',
     tint: tintColorDark,
     icon: '#a8a8a8',
     tabIconDefault: '#888',
     tabIconSelected: tintColorDark,
     border: '#444',
     inputBackground: '#333',
   },
 };
 