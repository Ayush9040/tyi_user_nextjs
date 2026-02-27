'use client';

import React from 'react';

interface InputComponentProps {
    type: string;
    placeholder: string;
    form: Record<string, any>;
    setField: React.Dispatch<React.SetStateAction<any>>;
    keyName: string;
    errorCheck?: (val: number) => void;
}

const InputComponent: React.FC<InputComponentProps> = ({
    type,
    placeholder,
    form,
    setField,
    keyName,
    errorCheck,
}) => {
    return (
        <input
            type={type}
            placeholder={placeholder}
            className="custom-input"
            value={form[keyName] || ''}
            onChange={(e) => {
                setField({ ...form, [keyName]: e.target.value });
                if (errorCheck) errorCheck(e.target.value ? 0 : 4);
            }}
        />
    );
};

export default InputComponent;
