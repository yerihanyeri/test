const App = () => {
  const clickHandler = (e: React.MouseEvent<HTMLHuttonElement, MouseEvent>) => {
    console.log(e)
  }
  return (
    <>
      <button onClick={clickHandler}>클릭하세요</button>
    </>
  )
}
export default App
