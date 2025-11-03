import './index.css'
import {useState} from 'react'
import Popup from 'reactjs-popup'
import 'reactjs-popup/dist/index.css'

function Home({choicesList}) {
  const [score, setScore] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)
  const [userChoice, setUserChoice] = useState(null)
  const [opponentChoice, setOpponentChoice] = useState(null)
  const [result, setResult] = useState('')

  const getResult = (userId, opponentId) => {
    if (userId === opponentId) return 'IT IS DRAW'
    if (
      (userId === 'ROCK' && opponentId === 'SCISSORS') ||
      (userId === 'SCISSORS' && opponentId === 'PAPER') ||
      (userId === 'PAPER' && opponentId === 'ROCK')
    ) {
      setScore(prev => prev + 1)
      return 'YOU WON'
    }
    setScore(prev => prev - 1)
    return 'YOU LOSE'
  }

  const onClickChoice = id => {
    const userSelection = choicesList.find(choice => choice.id === id)
    const opponentSelection =
      choicesList[Math.floor(Math.random() * choicesList.length)]
    const gameResult = getResult(userSelection.id, opponentSelection.id)
    setUserChoice(userSelection)
    setOpponentChoice(opponentSelection)
    setResult(gameResult)
    setIsPlaying(false)
  }

  const onClickPlayAgain = () => {
    setIsPlaying(true)
    setUserChoice(null)
    setOpponentChoice(null)
    setResult('')
  }

  return (
    <div className="background">
      <h1>Rock Paper Scissors</h1>
      <div className="container">
        <div className="score-container">
          <div className="game-title">
            <h1>ROCK</h1>
            <h1>PAPER</h1>
            <h1>SCISSORS</h1>
          </div>
          <div className="score-box">
            <p>Score</p>
            <p className="score-value">{score}</p>
          </div>
        </div>

        {isPlaying ? (
          <div className="choices-container">
            {choicesList.map(choice => (
              <button
                type="button"
                key={choice.id}
                className="choice-btn"
                data-testid={
                  choice.id === 'ROCK'
                    ? 'rockButton'
                    : choice.id === 'PAPER'
                    ? 'paperButton'
                    : 'scissorsButton'
                }
                onClick={() => onClickChoice(choice.id)}
              >
                <img
                  src={choice.imageUrl}
                  alt={choice.id}
                  className="choice-img"
                />
              </button>
            ))}
          </div>
        ) : (
          <div className="result-view">
            <div className="choices-display">
              <div>
                <h3>You</h3>
                <img
                  src={userChoice.imageUrl}
                  alt="your choice"
                  className="result-img"
                />
              </div>
              <div>
                <h3>Opponent</h3>
                <img
                  src={opponentChoice.imageUrl}
                  alt="opponent choice"
                  className="result-img"
                />
              </div>
            </div>
            <p className="result-text">{result}</p>
            <button
              type="button"
              className="play-again-btn"
              onClick={onClickPlayAgain}
            >
              PLAY AGAIN
            </button>
          </div>
        )}

        <Popup
          modal
          trigger={
            <button type="button" className="rules-btn">
              Rules
            </button>
          }
          className="popup-content"
        >
          {close => (
            <div className="rules-popup">
              <button
                type="button"
                className="close-btn"
                onClick={() => close()}
              >
                ✕
              </button>
              <img
                src="https://assets.ccbp.in/frontend/react-js/rock-paper-scissor/rules-image.png"
                alt="rules"
                className="rules-img"
              />
            </div>
          )}
        </Popup>
      </div>
    </div>
  )
}

export default Home
