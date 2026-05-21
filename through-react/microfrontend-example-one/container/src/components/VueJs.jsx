import React, { useEffect, useRef } from "react";

// Option 1: Simple wrapper that can be used with lazy()
const VueJsWrapper = () => {
    const ref = useRef(null);
    const appRef = useRef(null);

    useEffect(() => {
        // Import mount function from Vue app
        const loadVueApp = async () => {
            try {
                const vueAppHost= await import("vueAppHost/VueApp");
                if(!vueAppHost) throw new Error("Failed to load Vue app:");

                const { mount } = vueAppHost;
                if (ref.current && !appRef.current && mount) {
                    appRef.current = mount(ref.current);
                }
            } catch (error) {
                console.error("Failed to load Vue app:", error);
            }
        };

        loadVueApp();

        // Cleanup on unmount
        return () => {
            if (appRef.current && appRef.current.unmount) {
                appRef.current.unmount();
                appRef.current = null;
            }
        };
    }, []);

    return <div ref={ref}></div>;
};

export default VueJsWrapper;