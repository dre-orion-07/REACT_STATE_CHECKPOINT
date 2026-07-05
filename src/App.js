import React, { Component } from 'react';
import './App.css';

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      person: {
        fullName: 'Ada Lovelace',
        bio: 'Ada Lovelace was an English mathematician and writer, chiefly known for her work on Charles Babbage\'s early mechanical general-purpose computer, the Analytical Engine. She is often regarded as the first computer programmer.',
        imgSrc: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Ada_Lovelace_portrait.jpg/440px-Ada_Lovelace_portrait.jpg',
        profession: 'Mathematician & First Computer Programmer',
      },
      show: false,
      timeSinceMounted: 0,
    };
  }

  // ── Lifecycle Methods ──────────────────────────────────────────────────────

  componentDidMount() {
    this.timerID = setInterval(() => {
      this.setState((prevState) => ({
        timeSinceMounted: prevState.timeSinceMounted + 1,
      }));
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.timerID);
  }

  // ── Handlers ───────────────────────────────────────────────────────────────

  toggleShow = () => {
    this.setState((prevState) => ({ show: !prevState.show }));
  };

  // ── Helpers ────────────────────────────────────────────────────────────────

  formatTime(seconds) {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}m ${s}s`;
  }

  // ── Render ─────────────────────────────────────────────────────────────────

  render() {
    const { person, show, timeSinceMounted } = this.state;

    return (
      <div className="app">
        {/* ── Header ── */}
        <header className="app-header">
          <span className="header-badge">React Class Component</span>
          <h1 className="app-title">Person Profile Viewer</h1>
          <p className="app-subtitle">Explore class-based components, state & lifecycle methods</p>
        </header>

        {/* ── Mount Timer ── */}
        <div className="timer-card">
          <div className="timer-icon">⏱</div>
          <div className="timer-info">
            <span className="timer-label">Component mounted</span>
            <span className="timer-value">{this.formatTime(timeSinceMounted)} ago</span>
          </div>
        </div>

        {/* ── Toggle Button ── */}
        <div className="button-wrapper">
          <button
            id="toggle-profile-btn"
            className={`toggle-btn ${show ? 'active' : ''}`}
            onClick={this.toggleShow}
          >
            {show ? '🙈  Hide Profile' : '👤  Show Profile'}
          </button>
        </div>

        {/* ── Profile Card ── */}
        <div className={`profile-wrapper ${show ? 'visible' : ''}`}>
          {show && (
            <div className="profile-card">
              <div className="profile-image-wrapper">
                <img
                  src={person.imgSrc}
                  alt={person.fullName}
                  className="profile-image"
                />
                <div className="profile-image-ring" />
              </div>
              <div className="profile-info">
                <h2 className="profile-name">{person.fullName}</h2>
                <span className="profile-profession">{person.profession}</span>
                <p className="profile-bio">{person.bio}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }
}

export default App;
