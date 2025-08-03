import styled from 'styled-components'

export const AppContainer = styled.div`
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #d7dfe9;
  font-family: 'Open Sans';
`

export const MemeGeneratorContainer = styled.div`
  width: 90%;
  max-width: 800px;
  background-color: #ffffff;
  border-radius: 8px;
  padding: 24px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
`

export const MemeForm = styled.form`
  display: flex;
  flex-direction: column;
`

export const MemeLabel = styled.label`
  color: #7e858e;
  margin-bottom: 8px;
  font-size: 14px;
`

export const MemeInput = styled.input`
  border: 1px solid #d7dfe9;
  border-radius: 4px;
  padding: 8px;
  margin-bottom: 16px;
  font-size: 14px;
  color: #1e293b;
`

export const MemeSelect = styled.select`
  border: 1px solid #d7dfe9;
  border-radius: 4px;
  padding: 8px;
  margin-bottom: 16px;
  font-size: 14px;
  color: #1e293b;
`

export const MemeButton = styled.button`
  background-color: #0b69ff;
  color: #ffffff;
  font-size: 14px;
  padding: 10px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  margin-top: 8px;

  &:hover {
    background-color: #0052cc;
  }
`

export const MemeDisplay = styled.div`
  background-image: url(${props => props.backgroundImage});
  background-size: cover;
  background-position: center;
  width: 100%;
  height: 400px;
  margin-top: 24px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  color: #ffffff;
  text-align: center;
`

export const MemeText = styled.p`
  font-size: ${props => props.fontSize}px;
  font-weight: bold;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.6);
`
export const MemeHeading = styled.h1`
  font-size: 24px;
  color: #35469c;
  margin-bottom: 24px;
  text-align: center;

  @media screen and (min-width: 768px) {
    font-size: 32px;
  }
`
