import type { Dispatch, SetStateAction } from 'react'

type Screen = 'start' | 'test' | 'result'

function Test({ setScreen }: { setScreen: Dispatch<SetStateAction<Screen>> }){

    return(
        <div className="Home">
            <div>
                <h1 className="numberq">Question 1: </h1>
                <input type="number" className="numberqinput" />
            </div>
            <button onClick={() => setScreen('result')}>Submit     </button>
            
        </div>
    )
}



export default Test
