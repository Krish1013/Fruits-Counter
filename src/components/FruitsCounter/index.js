// Write your code here

import {Component} from 'react'

import './index.css'

class FruitsCount extends Component {
  state = {mangoes: 0, bananas: 0}

  eatMango = () => {
    this.setState(prevState => ({
      mangoes: prevState.mangoes + 1,
    }))
  }

  eatBanana = () => {
    this.setState(prevState => ({
      bananas: prevState.bananas + 1,
    }))
  }

  render() {
    const {mangoes, bananas} = this.state
    return (
      <div className="fruits-container">
        <h1 className="heading">
          Bob ate <span className="span">{mangoes}</span> mangoes
          <span className="span"> {bananas}</span> bananas
        </h1>
        <div className="fruits-img-container">
          <div>
            <img
              className="img"
              src="https://assets.ccbp.in/frontend/react-js/mango-img.png"
              alt="mango"
            />
            <div>
              <button className="button" onClick={this.eatMango}>
                Eat Mango
              </button>
            </div>
          </div>

          <div>
            <img
              className="img"
              src="https://assets.ccbp.in/frontend/react-js/banana-img.png"
              alt="banana"
            />
            <div>
              <button className="button" onClick={this.eatBanana}>
                Eat Banana
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }
}

export default FruitsCount
