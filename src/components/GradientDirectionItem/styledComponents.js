// Style your elements here
import styled from 'styled-components'

export const DirectionButton = styled.button`
  height: 40px;
  width: 120px;
  padding: 4px;
  background-color: grey;
  font-size: 21px;
  font-family: Roboto;
  color: #1e293b;
  border: none;
  border-radius: 7px;
  opacity: ${props => (props.clicked ? '0.5' : 1)};
`
