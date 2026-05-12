const LoadingSpinner = ({ text = 'Loading...' }) => {
  return (
    <div className="spinner-container">
      <div className="spinner"></div>
      <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>{text}</p>
    </div>
  );
};

export default LoadingSpinner;
