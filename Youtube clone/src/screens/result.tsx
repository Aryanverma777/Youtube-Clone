import type { Dispatch, SetStateAction } from 'react'

type Screen = 'start' | 'test' | 'result'

function Result({ setScreen }: { setScreen: Dispatch<SetStateAction<Screen>> }){

    return(
        <div className="Home">
            <div>
                <h1 className="numberq">Number of Questions: </h1>
                <input type="number" className="numberqinput" />
                <button onClick={() => setScreen('start')}>Go Back</button>
            </div>
            
        </div>
    )
}



export default Result
