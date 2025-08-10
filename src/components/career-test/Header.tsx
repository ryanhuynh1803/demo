import React from 'react';
import { MoreHorizontal } from 'lucide-react';

const Header = () => {
    return (
        <header className="chat-header">
            <h1 className="chat-title">NaviU</h1>
            <button className="chat-options-button">
                <MoreHorizontal size={20} />
            </button>
        </header>
    );
};

export default Header;