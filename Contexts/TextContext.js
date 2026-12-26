import { createContext } from 'react';
const TextContext = createContext({
  sharedText: '',
  setSharedText: () => {},
});
export default TextContext;