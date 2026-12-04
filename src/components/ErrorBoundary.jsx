import { Component } from "react";

export default class ErrorBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error, info) {
    // Send this to a monitoring service in production, for example Sentry.
    console.error(`Section "${this.props.label}" failed`, error, info.componentStack);
  }

  // A failed lazy import stays failed for the life of the page, so the
  // reliable recovery is a reload. This also picks up a new deployment.
  reload = () => window.location.reload();

  render() {
    if (this.state.failed) {
      return (
        <div className="section-error container" role="alert">
          <p>This section could not load. Check your connection, then reload the page.</p>
          <button type="button" className="button" onClick={this.reload}>
            Reload page
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
