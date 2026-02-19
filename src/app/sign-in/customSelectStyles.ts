import type { StylesConfig } from 'react-select';

export const customStyles = (isError: boolean): StylesConfig => ({
    control: (provided: any) => ({
        ...provided,
        border: isError ? '1px solid red' : '1px solid #ccc',
        borderRadius: '8px',
        padding: '4px',
        boxShadow: 'none',
        '&:hover': { borderColor: isError ? 'red' : '#888' },
    }),
    option: (provided: any, state: any) => ({
        ...provided,
        backgroundColor: state.isSelected ? '#CA4625' : state.isFocused ? '#f5f5f5' : 'white',
        color: state.isSelected ? 'white' : 'black',
        cursor: 'pointer',
    }),
    menu: (provided: any) => ({
        ...provided,
        zIndex: 9999,
    }),
    placeholder: (provided: any) => ({
        ...provided,
        color: '#999',
    }),
});
