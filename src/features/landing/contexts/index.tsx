"use client";

import {
    createContext,
    useContext,
    useState,
    ReactNode,
    Dispatch,
    SetStateAction,
} from "react";

export type LandingContextType = {
    showHelpSupportModal: boolean;
    setShowHelpSupportModal: Dispatch<SetStateAction<boolean>>;
};

const LandingContext = createContext<LandingContextType | null>(null);

export const LandingProvider = ({ children }: { children: ReactNode }) => {
    const [showHelpSupportModal, setShowHelpSupportModal] = useState(false);

    return (
        <LandingContext.Provider
            value={{
                showHelpSupportModal,
                setShowHelpSupportModal,
            }}
        >
            {children}
        </LandingContext.Provider>
    );
};

export const useLandingContext = () => {
    const context = useContext(LandingContext);

    if (!context) {
        throw new Error(
            "useLandingContext must be used within <LandingProvider />"
        );
    }

    return context;
};

export default LandingContext;