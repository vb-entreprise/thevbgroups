import React, { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      error,
    };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error:', error, errorInfo);
    // Here you could add error reporting service call
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 py-12">
          <div className="max-w-xl w-full space-y-8 text-center">
            <div className="space-y-4">
              <h1 className="text-4xl font-bold text-vb-primary">Oops! Something went wrong</h1>
              <p className="text-xl text-gray-600">
                We're sorry for the inconvenience. Please try refreshing the page or contact support if the problem persists.
              </p>
              <div className="mt-8">
                <button
                  onClick={() => window.location.reload()}
                  className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-vb-primary hover:bg-opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-vb-primary"
                >
                  Refresh Page
                </button>
              </div>
              <p className="mt-4 text-sm text-gray-500">
                Error: {this.state.error?.message || 'Unknown error'}
              </p>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary; 