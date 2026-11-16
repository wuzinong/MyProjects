import { Component } from 'react'
import type { ReactNode } from 'react'

export default class FeatureBoundary extends Component<
  { children: ReactNode; fallback: ReactNode; name: string },
  { failed: boolean }
> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidCatch(error: Error) {
    console.error(`${this.props.name} failed:`, error)
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}
