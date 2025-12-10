import ParentComponent from './ContextApi';
import TempCalculator from './TempCalculator';
import ButtonToggle from './ButtonToggle'
import ColourDropDown from './ColourDropDown'
import LiveParagraph from './LiveParagraph'
import Application from './LetterTiles'
import Counter from "./Counter";
import TicTacToe from './ClaudeTicTacToe';
import PropsDrilling from './PropsDrilling';
import { AppWithProvider as ProfileContext } from './UserProfileContext';
import { PhoneBook } from './PhoneBook';
import ListManager from './ListManager';

const App = () => {
  return (
    <main>
      <div className='pattern' />
      <div className='wrapper'>
        {/* <ButtonToggle />
        <ColourDropDown />
        <LiveParagraph />
        <Application />
        <TempCalculator />
        <ParentComponent />
        <Counter /> */}
        <TicTacToe />
        {/* <PropsDrilling />
        <ProfileContext />
        <PhoneBook />
        <ListManager /> */}
      </div>
    </main>
  )
}

export default App