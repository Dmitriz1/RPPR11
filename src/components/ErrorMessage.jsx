import React from 'react';

const ErrorMessage = ({ message, onRetry }) => {
    return (
        <div style={{
            backgroundColor: '#fee',
            border: '1px solid #fcc',
            borderRadius: '8px',
            padding: '20px',
            textAlign: 'center',
            margin: '20px 0'
        }}>
            <h3 style={{ color: '#c33', marginBottom: '10px' }}>❌ Ошибка</h3>
            <p style={{ color: '#666' }}>{message}</p>
            {onRetry && (
                <button
                    onClick={onRetry}
                    style={{
                        marginTop: '10px',
                        padding: '8px 16px',
                        backgroundColor: '#3498db',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer'
                    }}
                >
                    Попробовать снова
                </button>
            )}
        </div>
    );
};

export default ErrorMessage;