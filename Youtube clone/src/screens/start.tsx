import type { Dispatch, SetStateAction } from 'react'

type Screen = 'start' | 'test' | 'result'

function Start({ setScreen }: { setScreen: Dispatch<SetStateAction<Screen>> }) {
  return (
    <div className="Home">
      <div>
        <h1 className="numberq">Number of Questions:</h1>
        <input type="number" className="numberqinput" />
      </div>
      <button onClick={() => setScreen('test')}>Start Test</button>
      
    </div>
  )
}

export default Start
