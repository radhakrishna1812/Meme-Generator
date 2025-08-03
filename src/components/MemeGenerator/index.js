import {Component} from 'react'
import {
  AppContainer,
  MemeGeneratorContainer,
  MemeForm,
  MemeLabel,
  MemeInput,
  MemeSelect,
  MemeHeading,
  MemeButton,
  MemeDisplay,
  MemeText,
} from './styledComponents'

const fontSizesOptionsList = [
  {optionId: '8', displayText: '8'},
  {optionId: '12', displayText: '12'},
  {optionId: '16', displayText: '16'},
  {optionId: '20', displayText: '20'},
  {optionId: '24', displayText: '24'},
  {optionId: '28', displayText: '28'},
  {optionId: '32', displayText: '32'},
]

class MemeGenerator extends Component {
  state = {
    backgroundImageUrl: '',
    topText: '',
    bottomText: '',
    activeFontSize: fontSizesOptionsList[0].optionId,
    isMemeGenerated: false,
  }

  onChangeImageUrl = event => {
    this.setState({backgroundImageUrl: event.target.value})
  }

  onChangeTopText = event => {
    this.setState({topText: event.target.value})
  }

  onChangeBottomText = event => {
    this.setState({bottomText: event.target.value})
  }

  onChangeFontSize = event => {
    this.setState({activeFontSize: event.target.value})
  }

  onGenerateMeme = event => {
    event.preventDefault()
    this.setState({isMemeGenerated: true})
  }

  render() {
    const {
      backgroundImageUrl,
      topText,
      bottomText,
      activeFontSize,
      isMemeGenerated,
    } = this.state

    return (
      <AppContainer>
        <MemeGeneratorContainer>
          <MemeForm onSubmit={this.onGenerateMeme}>
            <MemeLabel htmlFor="imageUrl">Image URL</MemeLabel>
            <MemeInput
              id="imageUrl"
              type="text"
              value={backgroundImageUrl}
              onChange={this.onChangeImageUrl}
              placeholder="Enter the Image URL"
            />
            <MemeHeading>Meme Generator</MemeHeading>
            <MemeLabel htmlFor="topText">Top Text</MemeLabel>
            <MemeInput
              id="topText"
              type="text"
              value={topText}
              onChange={this.onChangeTopText}
              placeholder="Enter the Top Text"
            />

            <MemeLabel htmlFor="bottomText">Bottom Text</MemeLabel>
            <MemeInput
              id="bottomText"
              type="text"
              value={bottomText}
              onChange={this.onChangeBottomText}
              placeholder="Enter the Bottom Text"
            />

            <MemeLabel htmlFor="fontSize">Font Size</MemeLabel>
            <MemeSelect
              id="fontSize"
              value={activeFontSize}
              onChange={this.onChangeFontSize}
            >
              {fontSizesOptionsList.map(each => (
                <option key={each.optionId} value={each.optionId}>
                  {each.displayText}
                </option>
              ))}
            </MemeSelect>

            <MemeButton type="submit">Generate</MemeButton>
          </MemeForm>

          {isMemeGenerated && (
            <MemeDisplay
              data-testid="meme"
              backgroundImage={backgroundImageUrl}
            >
              <MemeText fontSize={activeFontSize}>{topText}</MemeText>
              <MemeText fontSize={activeFontSize}>{bottomText}</MemeText>
            </MemeDisplay>
          )}
        </MemeGeneratorContainer>
      </AppContainer>
    )
  }
}

export default MemeGenerator
