// styles
import '../scss/style.scss';

// scripts
import { configEventsClickInGame, configEventsSettingGame, configEventsEndGame, configEventsStartGame, configEventsLoadPages} from './ui/events';
import { startTimerState, timerState1, timerState2 } from './data/state';
import { getStartTimer, saveStartTimer, saveTimer1, saveTimer2 } from './data/storage';


// ||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||


configEventsStartGame()
configEventsClickInGame()
configEventsEndGame()
configEventsSettingGame()
if (!startTimerState.val) {
      saveStartTimer(600_000)
      startTimerState.val = getStartTimer()
      if (startTimerState.val) {
            saveTimer1(startTimerState.val)
            saveTimer2(startTimerState.val)
            timerState1.val = startTimerState.val;
            timerState2.val = startTimerState.val;
      }
}
configEventsLoadPages()