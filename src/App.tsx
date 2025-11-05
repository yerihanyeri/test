import { useState } from 'react'
const App = () => {
  const [state, setState] = useState({
    currentNumber: '0',
    previousNumber: '',
    operation: null,
    isNewNumber: true,
  })

  const handleClear = () => {
    console.log('clear')
  }
  const handleDot = () => {
    console.log('dot')
  }

  // 숫자 버튼을 클릭하는 경우에 실행되는 함수
  const handleNumberClick = (
    event: React.MouseEvent<HTMLInputElement, MouseEvent>
  ) => {
    console.log(event.currentTarget.value)
    const value = event.currentTarget.value
    if (state.isNewNumber) {
      // 기존 숫자에 새로운 숫자를 이어 붙임
      setState({ ...state, currentNumber: value, isNewNumber: false })
    } else {
      setState({
        ...state,
        currentNumber: state.currentNumber + value,
      })
    }
  }

  const handleOperatorClick = (
    event: React.MouseEvent<HTMLInputElement, MouseEvent>
  ) => {
    console.log(event.currentTarget.value)
  }

  return (
    <article className="calculator">
      <form name="forms">
        <input type="text" name="output" value={state.currentNumber} readOnly />

        <input
          type="button"
          className="clear"
          value="C"
          onClick={handleClear}
        />
        <input
          type="button"
          className="operator"
          value="/"
          onClick={handleNumberClick}
        />
        <input type="button" value="1" onClick={handleNumberClick} />
        <input type="button" value="2" onClick={handleNumberClick} />
        <input type="button" value="3" onClick={handleNumberClick} />
        <input
          type="button"
          className="operator"
          value="*"
          onClick={handleOperatorClick}
        />
        <input type="button" value="4" onClick={handleNumberClick} />
        <input type="button" value="5" onClick={handleNumberClick} />
        <input type="button" value="6" onClick={handleNumberClick} />
        <input
          type="button"
          className="operator"
          value="+"
          onClick={handleOperatorClick}
        />
        <input type="button" value="7" onClick={handleNumberClick} />
        <input type="button" value="8" onClick={handleNumberClick} />
        <input type="button" value="9" onClick={handleNumberClick} />
        <input
          type="button"
          className="operator"
          value="-"
          onClick={handleOperatorClick}
        />
        <input type="button" className="dot" value="." onClick={handleDot} />
        <input type="button" value="0" />
        <input
          type="button"
          className="operator result"
          value="="
          onClick={handleOperatorClick}
        />
      </form>
    </article>
  )
}

export default App
