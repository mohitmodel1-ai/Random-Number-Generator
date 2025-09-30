// Write your code here
import {Component} from 'react'
import './index.css'

class RandomNumberGenerator extends Component {
  state = {number: 0}

  onGenrate = () => {
    const randomNumber = Math.ceil(Math.random() * 101)
    this.setState({number: randomNumber})
  }
  render() {
    const {number} = this.state

    return (
      <div className="app-container">
        <div className="generator-container ">
          <h1 className="heading">Random Number</h1>
          <p>Gemrate a random number in the range of 0 to 100</p>

          <button
            className="generate-button"
            type="button"
            onClick={this.onGenrate}
          >
            Genrate
          </button>
          <p className="random-number">{number}</p>
        </div>
      </div>
    )
  }
}

export default RandomNumberGenerator
