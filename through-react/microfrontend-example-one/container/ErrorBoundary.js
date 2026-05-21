import React from "react";

class ErrorBoundary extends React.Component {
    constructor(props){
        super(props);
        this.state = {
            hasError: false
        }
    }

    static getDerivedStateFromError(error){
        return {
            hasError: true
        }
    }

    componentDidCatch(error, errorInfo){
            console.error("Microfrontend crashed:", error, errorInfo);
    }

    render() {
        if(this.state.hasError){
            return this.props.fallback || <h3 className="text-danger">Something went wrong</h3>
        }

        return this.props.children
    }
}

export default ErrorBoundary;