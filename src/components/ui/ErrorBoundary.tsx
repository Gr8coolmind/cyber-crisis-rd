import { Component, type ErrorInfo, type ReactNode } from 'react';
export class ErrorBoundary extends Component<
  {
    children: ReactNode;
  },
  {
    failed: boolean;
  }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Error de interfaz', error.message, info.componentStack);
  }
  render() {
    return this.state.failed ? (
      <main className="fatal">
        <h1>No se pudo mostrar esta vista</h1>
        <p>
          Recarga para recuperar la última sesión guardada. Si el error persiste, inicia una sesión nueva.
        </p>
        <button onClick={() => location.reload()}>Recargar aplicación</button>
      </main>
    ) : (
      this.props.children
    );
  }
}
