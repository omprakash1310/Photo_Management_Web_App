function Toast({ message }) {
  if (!message) return null;

  return (
    <div className="toast-center">
      <span className="toast-icon">✔</span>
      {message}
    </div>
  );
}

export default Toast;
