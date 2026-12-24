import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<{ children: ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error?.message || 'שגיאה לא צפויה בטעינת המשחק',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('App ErrorBoundary caught error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          dir="rtl"
          className="fixed inset-0 flex items-center justify-center bg-[#8ad4ff] p-6"
        >
          <div className="max-w-md w-full rounded-3xl bg-white border-2 border-[#14213d] shadow-[0_8px_0_#14213d] p-6 text-center">
            <h1 className="font-display font-black text-2xl text-[#14213d]">
              אופס! משהו השתבש בטעינה
            </h1>
            <p className="text-sm font-bold text-slate-600 mt-2 leading-relaxed">
              נסו לרענן את העמוד או לבדוק שהדפדפן תומך בגרפיקת WebGL תלת-ממדית.
            </p>
            {this.state.message && (
              <div className="mt-3 rounded-xl bg-slate-100 border border-slate-200 px-3 py-2 text-xs text-slate-700 font-mono break-words" dir="ltr">
                {this.state.message}
              </div>
            )}
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-4 rounded-2xl bg-[#f59e0b] hover:bg-[#fbbf24] text-[#14213d] font-display font-black px-6 py-2.5 border-2 border-[#14213d] shadow-[0_4px_0_#14213d] cursor-pointer"
            >
              טען מחדש
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
