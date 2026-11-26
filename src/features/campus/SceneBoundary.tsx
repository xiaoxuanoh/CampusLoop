import { Component } from 'react'
import type { ReactNode } from 'react'

type SceneBoundaryProps = {
  children: ReactNode
  onError: () => void
}

type SceneBoundaryState = {
  failed: boolean
}

export class SceneBoundary extends Component<SceneBoundaryProps, SceneBoundaryState> {
  state: SceneBoundaryState = { failed: false }

  static getDerivedStateFromError(): SceneBoundaryState {
    return { failed: true }
  }

  componentDidCatch() {
    this.props.onError()
  }

  render() {
    return this.state.failed ? null : this.props.children
  }
}
