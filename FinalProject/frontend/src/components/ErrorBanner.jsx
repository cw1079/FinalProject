/**
 * ErrorBanner Component.
 * Displays a dismissible error message to the user.
 */
function ErrorBanner({ message }){
    if (!message) return null;
    return <div className="banner banner-error" role="alert">{message}</div>; 
}

export default ErrorBanner;