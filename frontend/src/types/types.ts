export interface ToastProps {
  message: string;
  type: 'success' | 'error';
  onClose: () => void;
}

export interface ToastState {
  message: string;
  type: 'success' | 'error';
  visible: boolean;
}