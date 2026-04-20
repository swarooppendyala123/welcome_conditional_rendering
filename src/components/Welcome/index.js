import {Component} from 'react'
import './index.css'

class Welcome extends Component {
  state = {isSubscribed: false}
  toggleSubscription = () => {
    this.setState(prevState => ({
      isSubscribed: !prevState.isSubscribed,
    }))
  }
  render() {
    const {isSubscribed} = this.state
    return (
      <div className="container">
        <h1 className="title">Welcome</h1>
        <p className="des">Thank you! Happy Learning</p>
          <button type="button" className="button" onClick={this.toggleSubscription}>
            {isSubscribed ? 'Subscribed' : 'Subscribe'}
          </button>
      </div>
    )
  }
}

export default Welcome
