import { useState } from "react"



function setScreen(screenName: 'start' | 'test' | 'result'): void {
    useState(screenName)
}

export { setScreen }