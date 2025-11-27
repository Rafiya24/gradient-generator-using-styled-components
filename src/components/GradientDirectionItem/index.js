// Write your code here
import {Component} from 'react'
import {DirectionButton} from './styledComponents'

class GradientDirectionItem extends Component {
  render() {
    const {direction, changeDirection} = this.props
    const {displayText, directionId, value} = direction

    const onClickDirection = () => {
      changeDirection(value)
    }

    return (
      <DirectionButton onClick={onClickDirection}>
        <li key={directionId}>{displayText}</li>
      </DirectionButton>
    )
  }
}

export default GradientDirectionItem
