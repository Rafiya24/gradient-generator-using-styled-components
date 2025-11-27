// Style your elements here
import styled from 'styled-components'

export const Container = styled.div`
  height: 100vh;
  padding: 100px;
  background-image: linear-gradient(
    to ${props => props.direction},
    ${props => props.firstColor},
    ${props => props.secondColor}
  );
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
`

export const ColorPickerContainer = styled.div`
  width: 300px;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
`
export const SubContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
`

export const Heading = styled.h1`
  font-size: 35;
  font-family: Roboto;
  color: #ededed;
`

export const Para = styled.p`
  font-size: 35;
  font-family: Roboto;
  color: #ededed;
`

export const UnorderedList = styled.ul`
  display: flex;
  justify-content: space-between;
  align-items: center;
  list-style-type: none;
  width: 570px;
`
export const ColorButton = styled.button`
  height: 50px;
  width: 100px;
  border: none;
  border-radius: 7px;
`
export const GenerateButton = styled.button`
  height: 30px;
  width: 70px;
  padding: 5px;
  background-color: #8ae323;
  border: none;
  border-radius: 5px;
`
