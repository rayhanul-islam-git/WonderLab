import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  fallbackTitle: string;
  fallbackEmoji: string;
  fallbackSubtitle?: string;
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export class Canvas3DErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // Gracefully fallback when WebGL context is unavailable on low-end / headless devices
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-sky-100 via-indigo-50 to-emerald-100 p-6 text-center dark:from-slate-900 dark:via-indigo-950 dark:to-slate-900">
          <div className="text-5xl">{this.props.fallbackEmoji}</div>
          <div className="mt-3 font-display text-lg font-bold text-slate-900 dark:text-white">
            {this.props.fallbackTitle}
          </div>
          {this.props.fallbackSubtitle && (
            <p className="mt-1 max-w-md text-xs text-slate-600 dark:text-slate-300">
              {this.props.fallbackSubtitle}
            </p>
          )}
        </div>
      );
    }
    return this.props.children;
  }
}
