// Write your code here
import {Component} from 'react'
import {
  Container,
  Para,
  Heading,
  UnorderedList,
  ColorButton,
  ColorPickerContainer,
  GenerateButton,
  SubContainer,
} from './styledComponents'
import GradientDirectionItem from '../GradientDirectionItem'

const gradientDirectionsList = [
  {directionId: 'TOP', value: 'top', displayText: 'Top'},
  {directionId: 'BOTTOM', value: 'bottom', displayText: 'Bottom'},
  {directionId: 'RIGHT', value: 'right', displayText: 'Right'},
  {directionId: 'LEFT', value: 'left', displayText: 'Left'},
]

class GradientGenerator extends Component {
  state = {
    firstColor: '#8ae323',
    secondColor: '#014f7b',
    direction: gradientDirectionsList[0].value,
    updatedFirstColor: '#8ae323',
    updatedSecondColor: '#014f7b',
  }

  onChangeFirstColor = event => {
    console.log(event.target.value)
    this.setState({updatedFirstColor: event.target.value})
  }

  onChangeSecondColor = event => {
    console.log(event.target.value)
    this.setState({updatedSecondColor: event.target.value})
  }

  changeDirection = direction => {
    this.setState({direction})
  }

  onClickGenerate = () => {
    const {updatedFirstColor, updatedSecondColor} = this.state
    console.log(updatedFirstColor, updatedSecondColor)
    this.setState({
      firstColor: updatedFirstColor,
      secondColor: updatedSecondColor,
    })
  }

  render() {
    const {
      firstColor,
      secondColor,
      direction,
      updatedFirstColor,
      updatedSecondColor,
    } = this.state
    console.log('FC:', firstColor, 'SC:', secondColor, 'D:', direction)
    return (
      <Container
        data-testid="gradientGenerator"
        firstColor={firstColor}
        secondColor={secondColor}
        direction={direction}
      >
        <Heading>Generate a CSS Color Gradient</Heading>
        <Para>Choose Direction</Para>
        <UnorderedList>
          {gradientDirectionsList.map(each => (
            <GradientDirectionItem
              key={each.directionId}
              direction={each}
              changeDirection={this.changeDirection}
            />
          ))}
        </UnorderedList>
        <Para>Pick the Colors</Para>
        <ColorPickerContainer>
          <SubContainer>
            <Para>{updatedFirstColor}</Para>
            <ColorButton
              as="input"
              type="color"
              value={updatedFirstColor}
              onChange={this.onChangeFirstColor}
            />
          </SubContainer>
          <SubContainer>
            <Para>{updatedSecondColor}</Para>
            <ColorButton
              as="input"
              type="color"
              value={updatedSecondColor}
              onChange={this.onChangeSecondColor}
            />
          </SubContainer>
        </ColorPickerContainer>
        <GenerateButton onClick={this.onClickGenerate}>Generate</GenerateButton>
      </Container>
    )
  }
}

export default GradientGenerator
