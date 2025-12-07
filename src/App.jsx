// Understanding global state management using only useContext hook in this app 

import Counter from './components/Counter';
import ThemeToggle from './components/ThemeToggle';

export default function App  () {
  return (
    <>
    {/* provide the components to the App to render on  UI / components rendered here  */}
    <Counter/>
    <ThemeToggle/>
    </>
  )
}


