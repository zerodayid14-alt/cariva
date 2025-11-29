'use client';

import React from 'react';
import { AlertTriangle, RefreshCw, Home, Bug } from 'lucide-react';

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
  errorInfo: React.ErrorInfo | null;
  retryCount: number;
}

interface ErrorBoundaryProps {
  children: React.ReactNode;
  fallback?: React.ComponentType<{ error: Error; errorInfo: React.ErrorInfo; retry: () => void; retryCount: number }>;
  onError?: (error: Error, errorInfo: React.ErrorInfo) => void;
  maxRetries?: number;
}

export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  private retryTimeouts: NodeJS.Timeout[] = [];

  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
      retryCount: 0,
    };
  }

  static getDerivedStateFromError(error: Error): Partial<ErrorBoundaryState> {
    return {
      hasError: true,
      error,
    };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    this.setState({
      error,
      errorInfo,
    });

    // Log error to monitoring service
    this.logError(error, errorInfo);

    // Call custom error handler
    this.props.onError?.(error, errorInfo);
  }

  componentWillUnmount() {
    // Clear any pending retry timeouts
    this.retryTimeouts.forEach(timeout => clearTimeout(timeout));
  }

  private logError = (error: Error, errorInfo: React.ErrorInfo) => {
    // In production, send to error monitoring service (Sentry, LogRocket, etc.)
    const errorData = {
      message: error.message,
      stack: error.stack,
      componentStack: errorInfo.componentStack,
      timestamp: new Date().toISOString(),
      userAgent: navigator.userAgent,
      url: window.location.href,
      retryCount: this.state.retryCount,
    };

    console.error('Error Boundary caught an error:', errorData);

    // Store in localStorage for debugging
    const errors = JSON.parse(localStorage.getItem('error-logs') || '[]');
    errors.push(errorData);
    
    // Keep only last 10 errors
    if (errors.length > 10) {
      errors.splice(0, errors.length - 10);
    }
    
    localStorage.setItem('error-logs', JSON.stringify(errors));

    // In production, you would send this to your monitoring service
    // Example: Sentry.captureException(error, { extra: errorInfo });
  };

  private retry = () => {
    const { maxRetries = 3 } = this.props;
    
    if (this.state.retryCount >= maxRetries) {
      return;
    }

    this.setState(prevState => ({
      hasError: false,
      error: null,
      errorInfo: null,
      retryCount: prevState.retryCount + 1,
    }));

    // Auto-retry after a delay
    const timeout = setTimeout(() => {
      this.setState({
        hasError: true,
        error: this.state.error,
        errorInfo: this.state.errorInfo,
      });
    }, 5000);

    this.retryTimeouts.push(timeout);
  };

  private reset = () => {
    this.setState({
      hasError: false,
      error: null,
      errorInfo: null,
      retryCount: 0,
    });
  };

  render() {
    if (this.state.hasError && this.state.error) {
      const FallbackComponent = this.props.fallback || DefaultErrorFallback;
      
      return (
        <FallbackComponent
          error={this.state.error}
          errorInfo={this.state.errorInfo!}
          retry={this.retry}
          retryCount={this.state.retryCount}
        />
      );
    }

    return this.props.children;
  }
}

// Default error fallback component
function DefaultErrorFallback({ 
  error, 
  errorInfo, 
  retry, 
  retryCount 
}: {
  error: Error;
  errorInfo: React.ErrorInfo;
  retry: () => void;
  retryCount: number;
}) {
  const isDevelopment = process.env.NODE_ENV === 'development';

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded-xl shadow-lg border border-gray-200 p-6">
        {/* Error Icon */}
        <div className="flex items-center justify-center w-16 h-16 bg-red-100 rounded-full mx-auto mb-4">
          <AlertTriangle className="w-8 h-8 text-red-600" />
        </div>

        {/* Error Title */}
        <h1 className="text-xl font-bold text-gray-900 text-center mb-2">
          Oops! Something went wrong
        </h1>

        {/* Error Message */}
        <p className="text-gray-600 text-center mb-6">
          We're sorry, but something unexpected happened. Our team has been notified.
        </p>

        {/* Action Buttons */}
        <div className="space-y-3">
          <button
            onClick={retry}
            disabled={retryCount >= 3}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
          >
            <RefreshCw className="w-4 h-4" />
            {retryCount >= 3 ? 'Max Retries Reached' : `Try Again (${retryCount}/3)`}
          </button>

          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => window.location.reload()}
              className="flex items-center justify-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
              Reload Page
            </button>

            <a
              href="/"
              className="flex items-center justify-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors"
            >
              <Home className="w-4 h-4" />
              Go Home
            </a>
          </div>
        </div>

        {/* Development Details */}
        {isDevelopment && (
          <details className="mt-6">
            <summary className="flex items-center gap-2 text-sm font-medium text-gray-700 cursor-pointer hover:text-gray-900">
              <Bug className="w-4 h-4" />
              Error Details (Development)
            </summary>
            <div className="mt-3 p-3 bg-gray-50 rounded-lg text-xs">
              <div className="mb-2">
                <strong>Error:</strong> {error.message}
              </div>
              <div className="mb-2">
                <strong>Stack:</strong>
                <pre className="mt-1 whitespace-pre-wrap text-red-600">
                  {error.stack}
                </pre>
              </div>
              <div>
                <strong>Component Stack:</strong>
                <pre className="mt-1 whitespace-pre-wrap text-blue-600">
                  {errorInfo.componentStack}
                </pre>
              </div>
            </div>
          </details>
        )}

        {/* Support Info */}
        <div className="mt-6 pt-6 border-t border-gray-200">
          <p className="text-sm text-gray-600 text-center">
            If this problem persists, please contact our support team:
          </p>
          <div className="mt-2 text-center">
            <a
              href="tel:+62-821-7499-6877"
              className="text-blue-600 hover:text-blue-700 text-sm font-medium"
            >
              +62 821 7499 6877
            </a>
            <span className="text-gray-400 mx-2">•</span>
            <a
              href="mailto:zerodayid14@gmail.com"
              className="text-blue-600 hover:text-blue-700 text-sm font-medium"
            >
              zerodayid14@gmail.com
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

// Hook for error handling in functional components
export function useErrorHandler() {
  const [error, setError] = React.useState<Error | null>(null);

  const resetError = React.useCallback(() => {
    setError(null);
  }, []);

  const captureError = React.useCallback((error: Error) => {
    setError(error);
    
    // Log error
    console.error('Error captured by useErrorHandler:', error);
    
    // Store error for debugging
    const errors = JSON.parse(localStorage.getItem('error-logs') || '[]');
    errors.push({
      message: error.message,
      stack: error.stack,
      timestamp: new Date().toISOString(),
      userAgent: navigator.userAgent,
      url: window.location.href,
    });
    
    localStorage.setItem('error-logs', JSON.stringify(errors));
  }, []);

  // Throw error to be caught by ErrorBoundary
  React.useEffect(() => {
    if (error) {
      throw error;
    }
  }, [error]);

  return { captureError, resetError };
}

// HOC for wrapping components with ErrorBoundary
export function withErrorBoundary<P extends object>(
  Component: React.ComponentType<P>,
  errorBoundaryProps?: Omit<ErrorBoundaryProps, 'children'>
) {
  return function WrappedComponent(props: P) {
    return (
      <ErrorBoundary {...errorBoundaryProps}>
        <Component {...props} />
      </ErrorBoundary>
    );
  };
}
